import hashlib
import importlib.util
import json
import re
import struct
from pathlib import Path
import tempfile
import unittest
from unittest import mock
import errno
import zipfile
from helpers.immutable_build_fixture import immutable_build_fixture

spec = importlib.util.spec_from_file_location('build_site', Path(__file__).resolve().parents[1] / 'scripts/build-site.py')
builder = importlib.util.module_from_spec(spec)
spec.loader.exec_module(builder)


class BuildTests(unittest.TestCase):
    def test_battle_pack_preserves_native_bytes_and_only_first_icon_frames(self):
        with builder.build_staging() as folder:
            site=Path(folder)
            (site/'assets/battle-ui').mkdir(parents=True)
            (site/'assets/battle-party').mkdir()
            paths=['assets/panel.png','assets/party.png','assets/icon.png','assets/font.png','assets/later.png']
            for i,name in enumerate(paths):(site/name).write_bytes(bytes([i+1])*17)
            (site/'assets/battle-ui/provenance.json').write_text(json.dumps({'panel':{'path':paths[0]}}))
            (site/'assets/battle-party/provenance.json').write_text(json.dumps({'base':paths[1],'same':paths[0]}))
            (site/'menu-assets.js').write_text('window.MENU_ASSETS='+json.dumps({'pokemonIcons':{'495':{'cells':[{'src':paths[2]},{'src':'assets/not-used.png'}]}},'unrelated':'assets/not-needed.png'})+';')
            (site/'pokedex-assets.js').write_text('window.POKEDEX_ASSETS='+json.dumps({'font':{'atlas':paths[3]},'unrelated':'assets/not-needed.png'})+';')
            (site/'later-menu.js').write_text('window.LATER_MENU='+json.dumps({'icons':{'643':{'cells':[{'src':paths[4]},{'src':'assets/not-used.png'}]}},'unrelated':'assets/not-needed.png'})+';Object.assign(MENU_ASSETS.pokemonIcons,LATER_MENU.icons);')
            report=builder.battle_ui_pack(site)
            raw=(site/'assets/battle-ui-pack.bin').read_bytes()
            length=struct.unpack_from('<I',raw,4)[0];index=json.loads(raw[8:8+length])
            self.assertEqual(report['images'],5)
            self.assertEqual(set(index),set(paths))
            self.assertEqual(report['bytes'],len(raw))
            for name,(offset,size) in index.items():
                self.assertEqual(raw[8+length+offset:8+length+offset+size],(site/name).read_bytes())
            (site/'assets/icon.png').unlink()
            with self.assertRaisesRegex(ValueError,'Missing pack image'):builder.battle_ui_pack(site)

    def test_pack_paths_cannot_escape_the_assets_directory(self):
        with builder.build_staging() as folder:
            site=Path(folder);(site/'assets').mkdir()
            for name in ['../outside.png','assets/../../outside.png','C:/outside.png','assets\\outside.png']:
                with self.assertRaisesRegex(ValueError,'Invalid pack image path'):
                    builder.image_pack(site,[name],'assets/test.bin',strict=True)

    def test_geographic_seasons_produce_separate_complete_family_packs(self):
        with builder.build_staging() as folder:
            site = Path(folder)
            (site / 'assets').mkdir()
            (site / 'assets/body.png').write_bytes(b'pixels')
            part = {'src': 'league-route10-assets.js', 'pack': 'assets/league-route10-pack.bin', 'zones': [355], 'seasons': {}}
            (site / part['src']).write_text('window.LEAGUE_PART_ASSETS={"extraImages":["assets/body.png"]};', encoding='utf-8')
            for season in range(4):
                row = {'src': f'league-route10-season{season}-assets.js', 'pack': f'assets/league-route10-season{season}-pack.bin', 'season': season, 'zones': [355]}
                part['seasons'][str(season)] = row
                (site / row['src']).write_text('window.LEAGUE_PART_ASSETS={"extraImages":["assets/body.png"]};', encoding='utf-8')
            (site / 'league-parts.js').write_text('window.LEAGUE_PARTS=' + json.dumps({'families': {'route10': part}}) + ';', encoding='utf-8')
            packs = builder.geographic_packs(site, 'league')
            self.assertEqual(len(packs), 5)
            self.assertTrue(all(row['images'] == 1 for row in packs.values()))
            del part['seasons']['3']
            (site / 'league-parts.js').write_text('window.LEAGUE_PARTS=' + json.dumps({'families': {'route10': part}}) + ';', encoding='utf-8')
            with self.assertRaisesRegex(ValueError, 'Incomplete geographic seasons'):
                builder.geographic_packs(site, 'league')

    def test_geographic_league_pack_keeps_direct_parent_images_and_explicit_material_patterns(self):
        with builder.build_staging() as folder:
            site = Path(folder)
            (site / 'assets').mkdir()
            for name, raw in [('gate.png', b'gate'), ('pressed.png', b'pressed')]:
                (site / 'assets' / name).write_bytes(raw)
            part = {'family': 'badgeGates', 'textures': {'gate': {'src': 'assets/gate.png'}}, 'extraImages': ['assets/pressed.png']}
            (site / 'league-badgeGates-assets.js').write_text('window.LEAGUE_PART_ASSETS=' + json.dumps(part) + ';', encoding='utf-8')
            manifest = {'families': {'badgeGates': {'src': 'league-badgeGates-assets.js', 'pack': 'assets/league-badgeGates-pack.bin'}}}
            (site / 'league-parts.js').write_text('window.LEAGUE_PARTS=' + json.dumps(manifest) + ';', encoding='utf-8')
            packs = builder.geographic_packs(site, 'league')
            self.assertEqual(packs['badgeGates']['images'], 2)
            raw = (site / packs['badgeGates']['pack']).read_bytes()
            count = struct.unpack_from('<I', raw, 4)[0]
            entries = json.loads(raw[8:8 + count])
            for name, (offset, size) in entries.items():
                self.assertEqual(raw[8 + count + offset:8 + count + offset + size], (site / name).read_bytes())

    def test_geographic_pack_rejects_manifest_escapes_and_missing_images(self):
        with builder.build_staging() as folder:
            site = Path(folder)
            with self.assertRaisesRegex(ValueError, 'prefix'):
                builder.geographic_packs(site, '../league')
            (site / 'assets').mkdir()
            (site / 'league-parts.js').write_text('window.LEAGUE_PARTS=' + json.dumps({'families': {'bad': {'src': '../foreign.js', 'pack': 'assets/league-bad-pack.bin'}}}) + ';', encoding='utf-8')
            with self.assertRaisesRegex(ValueError, 'path'):
                builder.geographic_packs(site, 'league')
            (site / 'league-parts.js').write_text('window.LEAGUE_PARTS=' + json.dumps({'families': {'bad': {'src': 'league-bad-assets.js', 'pack': 'assets/league-bad-pack.bin'}}}) + ';', encoding='utf-8')
            (site / 'league-bad-assets.js').write_text('window.LEAGUE_PART_ASSETS={"extraImages":["assets/missing.png"]};', encoding='utf-8')
            with self.assertRaisesRegex(ValueError, 'Missing pack image'):
                builder.geographic_packs(site, 'league')
            self.assertFalse((site / 'assets/league-bad-pack.bin').exists())

    def test_publish_renames_complete_tree_without_copying(self):
        with builder.build_staging() as folder:
            folder=Path(folder);site=folder/'staged';site.mkdir()
            (site/'asset.bin').write_bytes(b'original');target=folder/'published'
            with mock.patch.object(builder.shutil,'copytree',side_effect=AssertionError('Unnecessary full-tree copy')):
                self.assertEqual(builder.publish_staging(site,target),'rename')
            self.assertFalse(site.exists())
            self.assertEqual((target/'asset.bin').read_bytes(),b'original')

    def test_publish_rejects_existing_output_and_preserves_both_trees(self):
        with builder.build_staging() as folder:
            folder=Path(folder);site=folder/'staged';site.mkdir();target=folder/'verified';target.mkdir()
            (site/'asset.bin').write_bytes(b'candidate');(target/'asset.bin').write_bytes(b'verified')
            with self.assertRaisesRegex(ValueError,'already exists'):
                builder.publish_staging(site,target)
            self.assertEqual((target/'asset.bin').read_bytes(),b'verified')
            self.assertEqual((site/'asset.bin').read_bytes(),b'candidate')

    def test_publish_copies_only_across_volumes_without_sharing_mutable_files(self):
        with builder.build_staging() as folder:
            folder=Path(folder);site=folder/'staged';site.mkdir();(site/'asset.bin').write_bytes(b'payload');target=folder/'published'
            with mock.patch.object(Path,'rename',side_effect=OSError(errno.EXDEV,'Different volume')):
                self.assertEqual(builder.publish_staging(site,target),'copy')
            self.assertEqual((target/'asset.bin').read_bytes(),b'payload')
            (target/'asset.bin').write_bytes(b'edited')
            self.assertEqual((site/'asset.bin').read_bytes(),b'payload')

    def test_publish_does_not_mask_permission_failures_with_a_copy(self):
        with builder.build_staging() as folder:
            folder=Path(folder);site=folder/'staged';site.mkdir();target=folder/'published'
            with mock.patch.object(Path,'rename',side_effect=PermissionError(errno.EACCES,'Denied')),mock.patch.object(builder.shutil,'copytree',side_effect=AssertionError('Unexpected fallback')):
                with self.assertRaises(PermissionError):builder.publish_staging(site,target)
            self.assertTrue(site.is_dir());self.assertFalse(target.exists())

    def test_checksum_guard(self):
        with builder.build_staging() as folder:
            archive = Path(folder)/'bad.zip'
            archive.write_bytes(b'wrong release')
            with self.assertRaisesRegex(ValueError, 'SHA-256'):
                builder.build(archive,Path(folder)/'site',native572_tail_partition=True)
            self.assertFalse((Path(folder)/'site').exists())

    def test_build_and_cache_version(self):
        with immutable_build_fixture(builder):
            with builder.build_staging() as folder:
                folder=Path(folder);archive=folder/'test.zip'
                with zipfile.ZipFile(archive,'w') as z:
                    z.writestr('soffiolieve/assets/animated/800-front.png',b'test asset')
                    z.writestr('soffiolieve/game.js','OLD RELEASE CODE')
                    # The current M3 runtime requires these exact native inputs;
                    # SRC deliberately does not duplicate the immutable RAW fixture.
                    native_fixture = Path(__file__).resolve().parent / 'fixtures/native572-original064'
                    native_text = (native_fixture / 'manifest.json').read_text(encoding='utf-8').replace('\r\n', '\n')
                    self.assertEqual(hashlib.sha256(native_text.encode('utf-8')).hexdigest(), 'bc24c2741b0eb20de24323d9033912d31c60917bbe7ecb64cf7b129d836dc253')
                    native_files = json.loads(native_text)['files']
                    self.assertEqual([row['relative'] for row in native_files], ['assets/animated/572-' + view + '.' + ext for view in ['back', 'front'] for ext in ['json', 'png']])
                    for row in native_files:
                        raw = (native_fixture / row['relative']).read_bytes()
                        self.assertEqual(hashlib.sha256(raw).hexdigest(), row['rawSHA256'])
                        self.assertEqual(len(raw), row['bytes'])
                        z.writestr('soffiolieve/' + row['relative'], raw)
                    for name in re.findall(r'<script\s+src="([^"]+)"', (builder.ROOT/'src/index.html').read_text(encoding='utf8')):
                        if not (builder.ROOT/'src'/name).exists():z.writestr('soffiolieve/'+name,'/* base fixture */')
                original=builder.ARCHIVE_SHA256
                try:
                    builder.ARCHIVE_SHA256=hashlib.sha256(archive.read_bytes()).hexdigest()
                    target=folder/'site';builder.build(archive,target,native572_tail_partition=True)
                    self.assertEqual((target/'game.js').read_bytes(),(builder.ROOT/'src/game.js').read_bytes())
                    manifest=json.loads((target/'build.json').read_text())
                    html=(target/'index.html').read_text(encoding='utf-8')
                    self.assertIn(f'app.js?v={manifest["revision"]}',html)
                    self.assertIn(f'app.css?v={manifest["revision"]}',html)
                    self.assertIn('game.js',manifest['startup']['scripts'])
                    self.assertEqual(len(re.findall(r'<script src=',html)),1)
                    pack=(target/'assets/field-pack.bin').read_bytes();self.assertEqual(pack[:4],b'SFP1');length=struct.unpack_from('<I',pack,4)[0];entries=json.loads(pack[8:8+length])
                    for name,(offset,size) in entries.items():self.assertEqual(pack[8+length+offset:8+length+offset+size],(target/name).read_bytes())
                    self.assertIn(f'data-build="{manifest["revision"]}"',html)
                    self.assertEqual((target/'assets/animated/800-front.png').read_bytes(),b'test asset')
                    for name, digest in manifest['files'].items():
                        self.assertEqual(hashlib.sha256((target/name).read_bytes()).hexdigest(),digest)
                    for name, digest in manifest['assets'].items():
                        self.assertEqual(hashlib.sha256((target/name).read_bytes()).hexdigest(),digest)
                    with self.assertRaisesRegex(ValueError,'already exists'):
                        builder.build(archive,target,native572_tail_partition=True)
                finally:builder.ARCHIVE_SHA256=original

    def test_unsafe_archive(self):
        with builder.build_staging() as folder:
            folder=Path(folder);archive=folder/'unsafe.zip'
            with zipfile.ZipFile(archive,'w') as z:z.writestr('../escape','bad')
            original=builder.ARCHIVE_SHA256
            try:
                builder.ARCHIVE_SHA256=hashlib.sha256(archive.read_bytes()).hexdigest()
                with self.assertRaisesRegex(ValueError,'Unsafe archive'):
                    builder.build(archive,folder/'site',native572_tail_partition=True)
                self.assertFalse((folder/'escape').exists())
            finally:builder.ARCHIVE_SHA256=original


    def test_shipped_local572_material_is_exact_and_rejects_missing_corrupt_or_swapped_assets(self):
        # Source-only asset qualification. No full build, Canvas or renderer.
        source = Path(__file__).resolve().parents[1] / 'src'
        with tempfile.TemporaryDirectory() as folder:
            selected = Path(folder) / 'src'
            originals = {}
            for relative in builder.NATIVE572_LOCAL_MATERIAL:
                target = selected / relative
                target.parent.mkdir(parents=True, exist_ok=True)
                originals[relative] = (source / relative).read_bytes()
                target.write_bytes(originals[relative])
            self.assertEqual(set(builder.validate_native572_local_material(selected)), set(originals))
            for relative, raw in originals.items():
                with self.subTest(asset=relative, fault='missing'):
                    target = selected / relative
                    target.unlink()
                    with self.assertRaisesRegex(ValueError, 'Native572 local material missing'):
                        builder.validate_native572_local_material(selected)
                    target.write_bytes(raw)
                with self.subTest(asset=relative, fault='corrupt'):
                    target.write_bytes(raw[:-1] + bytes([raw[-1] ^ 1]))
                    with self.assertRaisesRegex(ValueError, 'Native572 local material RAW differs'):
                        builder.validate_native572_local_material(selected)
                    target.write_bytes(raw)
            front = 'assets/native572-botta1-local/front-atlas.png'
            back = 'assets/native572-botta1-local/back-atlas.png'
            (selected / front).write_bytes(originals[back])
            (selected / back).write_bytes(originals[front])
            with self.assertRaisesRegex(ValueError, 'Native572 local material RAW differs'):
                builder.validate_native572_local_material(selected)
            # Exercise the actual build entry: no archive read or published output
            # is allowed when the shipped runtime lacks one required material.
            for relative, raw in originals.items():
                (selected / relative).write_bytes(raw)
            (selected / 'minccino-moves.js').write_bytes((source / 'minccino-moves.js').read_bytes())
            (selected / 'assets/native541-local-p1/manifest.json').unlink()
            target = Path(folder) / 'not-published'
            with mock.patch.object(builder, 'ROOT', selected.parent):
                with self.assertRaisesRegex(ValueError, 'Native572 local material missing'):
                    builder.build(Path(folder) / 'archive-must-not-be-read.zip', target, native572_tail_partition=True)
            self.assertFalse(target.exists())
