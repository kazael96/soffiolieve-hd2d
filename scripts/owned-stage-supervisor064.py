"""Private external watchdog. Original target argv/stdio are never rewritten."""
import os,sys,json,time,subprocess,threading,signal,ctypes,ctypes.wintypes as W
import traceback
from pathlib import Path
from types import SimpleNamespace
LIMIT=419430400
STOP=threading.Event()
ATOMIC_IO=dict(pid=os.getpid(),writeCalls=0,replaceAttempts=0,failedReplaceAttempts=0,contendedWrites=0,recoveredWrites=0,unrecoveredWrites=0,firstError=None,lastError=None,readCalls=0,readAttempts=0,failedReadAttempts=0,contendedReads=0,recoveredReads=0,unrecoveredReads=0,firstReadError=None,lastReadError=None)
def command_reader():
 for line in sys.stdin:
  if line.strip()!='ABORT':STOP.set();return
  STOP.set()
 STOP.set() # parent pipe closed: never leave original work running
def replace_receipt064(pending,path,existing):
 # Native FileRenameInfoEx replaces an open shared-delete destination without
 # the temporary missing-name window observed with ReplaceFileW. Unsupported
 # APIs/filesystems fail closed; never fall back to non-atomic or in-place IO.
 if os.name!='nt'or not existing:return os.replace(pending,path)
 k=ctypes.WinDLL('kernel32',use_last_error=True)
 k.CreateFileW.argtypes=[W.LPCWSTR,W.DWORD,W.DWORD,W.LPVOID,W.DWORD,W.DWORD,W.HANDLE];k.CreateFileW.restype=W.HANDLE
 k.SetFileInformationByHandle.argtypes=[W.HANDLE,ctypes.c_int,W.LPVOID,W.DWORD];k.SetFileInformationByHandle.restype=W.BOOL
 k.CloseHandle.argtypes=[W.HANDLE];k.CloseHandle.restype=W.BOOL
 class RenameInfo(ctypes.Structure):
  _fields_=[('Flags',W.DWORD),('RootDirectory',W.HANDLE),('FileNameLength',W.DWORD),('FileName',W.WCHAR*1)]
 raw=str(path).encode('utf-16-le');size=max(ctypes.sizeof(RenameInfo),RenameInfo.FileName.offset+len(raw)+2);buffer=ctypes.create_string_buffer(size)
 info=RenameInfo.from_buffer(buffer);info.Flags=1|2;info.RootDirectory=None;info.FileNameLength=len(raw)
 ctypes.memmove(ctypes.addressof(buffer)+RenameInfo.FileName.offset,raw,len(raw))
 handle=k.CreateFileW(str(pending),0x00010000,1|2|4,None,3,0x80,None)
 if handle==ctypes.c_void_p(-1).value:raise ctypes.WinError(ctypes.get_last_error())
 try:
  if not k.SetFileInformationByHandle(handle,22,buffer,size):raise ctypes.WinError(ctypes.get_last_error())
 finally:k.CloseHandle(handle)

def save(path,value):
 # An existing Windows receipt may briefly be held without FILE_SHARE_DELETE
 # by a concurrent reader. Retry only this atomic replacement, never the
 # target/owner. Persistent access failures retain the first actual exception.
 q=Path(str(path)+'.pending');existing=Path(path).exists();start=time.monotonic();first=None;retries=0;ATOMIC_IO['writeCalls']+=1
 while True:
  ATOMIC_IO['replaceAttempts']+=1;entry=dict(ATOMIC_IO)
  if retries:entry['recoveredWrites']+=1
  receipt=dict(value);diagnostics=dict(receipt.get('atomicIOByProcess',{}));diagnostics[str(os.getpid())]=entry;receipt['atomicIOByProcess']=diagnostics
  raw=(json.dumps(receipt,separators=(',',':'))+'\n').encode('utf8')
  if len(raw)>1048576:raise RuntimeError('Owned supervisor receipt exceeds1MiB')
  q.write_bytes(raw)
  try:replace_receipt064(q,path,existing)
  except OSError as error:
   ATOMIC_IO['failedReplaceAttempts']+=1;detail=dict(winerror=getattr(error,'winerror',None),message=str(error)[:1024],path=str(path))
   ATOMIC_IO['firstError']=ATOMIC_IO['firstError']or detail;ATOMIC_IO['lastError']=detail
   if first is None:first=error;ATOMIC_IO['contendedWrites']+=1
   if os.name!='nt'or not existing or getattr(error,'winerror',None)not in[5,32,33]or retries>=20 or time.monotonic()-start>=.1:
    ATOMIC_IO['unrecoveredWrites']+=1;raise first
   retries+=1;time.sleep(min(.005,max(0,.1-(time.monotonic()-start))))
  else:
   if retries:ATOMIC_IO['recoveredWrites']+=1
   return
def open_receipt_text064(path):
 # An atomic rename must remain legal while this exact reader handle is open.
 # Config files and /proc readers are unchanged; only concurrent receipts use it.
 if os.name!='nt':return Path(path).open()
 import msvcrt
 k=ctypes.WinDLL('kernel32',use_last_error=True)
 k.CreateFileW.argtypes=[W.LPCWSTR,W.DWORD,W.DWORD,W.LPVOID,W.DWORD,W.DWORD,W.HANDLE];k.CreateFileW.restype=W.HANDLE
 k.CloseHandle.argtypes=[W.HANDLE];k.CloseHandle.restype=W.BOOL
 handle=k.CreateFileW(str(path),0x80000000,1|2|4,None,3,0x80,None)
 if handle==ctypes.c_void_p(-1).value:raise ctypes.WinError(ctypes.get_last_error())
 try:fd=msvcrt.open_osfhandle(int(handle),os.O_RDONLY|os.O_NOINHERIT)
 except BaseException:
  k.CloseHandle(handle);raise
 try:return os.fdopen(fd,'r',encoding='utf8')
 except BaseException:
  os.close(fd);raise

def read_receipt(path):
 # Match only the observed Windows access/sharing failure. Never retry malformed
 # JSON, missing files or arbitrary I/O; no stale/default receipt is substituted.
 start=time.monotonic();first=None;retries=0;ATOMIC_IO['readCalls']+=1
 while True:
  ATOMIC_IO['readAttempts']+=1
  try:
   with open_receipt_text064(path)as stream:raw=stream.read()
  except OSError as error:
   ATOMIC_IO['failedReadAttempts']+=1;detail=dict(type=type(error).__name__,errno=error.errno,winerror=getattr(error,'winerror',None),message=str(error)[:1024],path=str(path))
   ATOMIC_IO['firstReadError']=ATOMIC_IO['firstReadError']or detail;ATOMIC_IO['lastReadError']=detail
   if first is None:first=error;ATOMIC_IO['contendedReads']+=1
   sharing=(isinstance(error,PermissionError)and error.errno==13)or getattr(error,'winerror',None)in[5,32,33]
   if os.name!='nt'or not sharing or retries>=20 or time.monotonic()-start>=.1:
    ATOMIC_IO['unrecoveredReads']+=1;raise first
   retries+=1;time.sleep(min(.005,max(0,.1-(time.monotonic()-start))))
  else:
   # Parsing happens outside the retried operation: malformed data fails closed.
   value=json.loads(raw)
   if retries:ATOMIC_IO['recoveredReads']+=1
   return value

def check_config(c):
 if set(c)!={'exe','args','cwd','state','workerState','deadlineEpochMs','timeoutMs','rssBytes','cpu'}:raise RuntimeError('Exact owned supervisor config required')
 if c['rssBytes']!=LIMIT or c['cpu']!=2 or not isinstance(c['timeoutMs'],int)or not 1<=c['timeoutMs']<=180000:raise RuntimeError('Fixed original resource budget required')
 if not os.path.isabs(c['exe'])or not os.path.isfile(c['exe'])or not os.path.isdir(c['cwd']):raise RuntimeError('Actual executable/cwd required')
 if not isinstance(c['args'],list)or not all(isinstance(a,str)and'\0'not in a for a in c['args']):raise RuntimeError('Exact literal argv required')
 for k in['state','workerState']:
  if not os.path.isabs(c[k])or Path(c[k]).exists():raise RuntimeError('Fresh absolute receipt required')
 if not isinstance(c['deadlineEpochMs'],int):raise RuntimeError('Actual outer deadline required')
def remaining(c):return max(0,(c['deadlineEpochMs']-int(time.time()*1000))/1000)
def linux_stat(pid):
 raw=Path('/proc/%d/stat'%pid).read_text();f=raw.rsplit(')',1)[1].split()
 return dict(pid=pid,startTicks=f[19],ppid=int(f[1]),state=f[0])
def require_birth(actual,expected):
 if actual['startTicks']!=expected:raise RuntimeError('Owned birth changed; refusing process operation')
 return actual
def linux_memory(pid):
 d={}
 for line in Path('/proc/%d/status'%pid).read_text().splitlines():
  if line.startswith(('VmRSS:','VmHWM:')):
   k,v,unit=line.split();
   if unit!='kB':raise RuntimeError('Original Linux RSS units unavailable')
   d[k[:-1]]=int(v)*1024
 if set(d)!={'VmRSS','VmHWM'}:raise RuntimeError('Original live Linux RSS/HWM unavailable')
 return d
def linux_run(c):
 if not all(hasattr(os,n)for n in['sched_getaffinity','sched_setaffinity','pidfd_open','wait4'])or not hasattr(signal,'pidfd_send_signal'):raise RuntimeError('Linux affinity/pidfd/wait4 APIs required; no fallback enforcement')
 boot=Path('/proc/sys/kernel/random/boot_id').read_text().strip();own=linux_stat(os.getpid());mask=set(sorted(os.sched_getaffinity(0))[:2])
 if len(mask)!=2:raise RuntimeError('Exactly two allowed CPUs required')
 os.sched_setaffinity(0,mask)
 if os.sched_getaffinity(0)!=mask:raise RuntimeError('Linux supervisor affinity did not apply')
 libc=ctypes.CDLL(None,use_errno=True)
 if libc.prctl(36,1,0,0,0)!=0:raise OSError(ctypes.get_errno(),'Owned subreaper unavailable')
 try:require_birth(own,str(int(own['startTicks'])+1));raise RuntimeError('Stale birth selfcheck did not reject')
 except RuntimeError as e:
  if not str(e).startswith('Owned birth changed'):raise
 require_birth(linux_stat(os.getpid()),own['startTicks'])
 state=dict(schema=1,platform='linux',status='READY',scope='OWNED_NODE_RSS',kernelMemoryCeiling=False,summedChromeRSS=False,supervisor=own,bootId=boot,cpuMask=sorted(mask),staleBirthRejected=True,subreaper=True)
 save(c['state'],state)
 if sys.stdin.readline().strip()!='LAUNCH':raise RuntimeError('Original parent launch gate required')
 if remaining(c)<=0:raise RuntimeError('Original deadline consumed before target launch')
 end=time.monotonic()+remaining(c)
 # Pin the child before its first original instruction. A fast exec/exit must
 # never race initial birth registration or leave unregistered descendants.
 gate_r,gate_w=os.pipe();pid=os.fork()
 if pid==0:
  try:
   os.close(gate_w);os.setsid()
   if os.read(gate_r,1)!=b'L':os._exit(125)
   os.close(gate_r);null_in=os.open(os.devnull,os.O_RDONLY);os.dup2(null_in,0)
   if null_in!=0:os.close(null_in)
   os.chdir(c['cwd']);os.execv(c['exe'],[c['exe'],*c['args']])
  except BaseException:
   os.write(2,b'Original target exec failed\n');os._exit(126)
 os.close(gate_r);p=SimpleNamespace(pid=pid,returncode=None)
 root=linux_stat(p.pid);root['depth']=0;known={};fds={};reason=None;root_code=None;ru=None;peak=0;samples=0;last=0
 def remember(q,depth):
  key=(q['pid'],q['startTicks'])
  if key not in known:
   fd=os.pidfd_open(q['pid'])
   try:require_birth(linux_stat(q['pid']),q['startTicks'])
   except BaseException:os.close(fd);raise
   fds[key]=fd;known[key]={**q,'depth':depth}
  return key
 try:remember(root,0)
 except BaseException:
  os.close(gate_w);os.waitpid(pid,0);raise
 os.write(gate_w,b'L');os.close(gate_w)
 threading.Thread(target=command_reader,daemon=True).start()
 def scan():
  allp={}
  for entry in Path('/proc').iterdir():
   if entry.name.isdigit():
    try:q=linux_stat(int(entry.name));allp[q['pid']]=q
    except(FileNotFoundError,ProcessLookupError,PermissionError):continue
  pending=[(root['pid'],0)]if allp.get(root['pid'],{}).get('startTicks')==root['startTicks']else[]
  # A subreaper has only this owned target and its adopted descendants.
  pending +=[(q['pid'],1)for q in allp.values()if q['ppid']==os.getpid()and q['pid']!=root['pid']]
  visited=set()
  while pending:
   pid,depth=pending.pop()
   if pid in visited or pid not in allp:continue
   visited.add(pid);q=allp[pid]
   if int(q['startTicks'])<int(root['startTicks']):raise RuntimeError('Owned ancestry birth mismatch')
   try:remember(q,depth)
   except(FileNotFoundError,ProcessLookupError):continue
   if q['state']!='Z':
    # Inherited mask was established before exec. Never mutate a numeric PID
    # after launch: pidfd has no affinity syscall and PID reuse must be inert.
    require_birth(linux_stat(pid),q['startTicks'])
    if os.sched_getaffinity(pid)!=mask:raise RuntimeError('Owned descendant CPU2 verification failed')
   pending +=[(x['pid'],depth+1)for x in allp.values()if x['ppid']==pid]
 def reap_root():
  nonlocal root_code,ru
  if root_code is not None:return
  pid,status,usage=os.wait4(p.pid,os.WNOHANG)
  if pid:root_code=os.waitstatus_to_exitcode(status);p.returncode=root_code;ru=usage
 def snapshot(status):
  state.update(status=status,target=root,rootExitCode=root_code,observedRootPeakRSSBytes=peak,rootSamples=samples,processes=list(known.values()),error=reason)
  save(c['state'],state)
 try:
  while root_code is None:
   scan();reap_root()
   if root_code is not None:break
   q=require_birth(linux_stat(p.pid),root['startTicks'])
   if q['state']!='Z':
    mem=linux_memory(p.pid);peak=max(peak,mem['VmRSS'],mem['VmHWM']);samples+=1
    if peak>LIMIT:reason='RSS_ROOT_HIGH_WATER_EXCEEDED';break
   if STOP.is_set():reason='OWNED_PARENT_ABORT';break
   if time.monotonic()>=end:reason='ORIGINAL_STAGE_DEADLINE';break
   if time.monotonic()-last>=.1:snapshot('RUNNING');last=time.monotonic()
   time.sleep(.025)
 except Exception as e:reason=reason or('OWNED_OBSERVER_FAILED: '+str(e))
 finally:
  # Terminate only birth-pinned pidfd capabilities; retain first failure.
  until=time.monotonic()+2;signalled=False
  while time.monotonic()<until:
   try:scan()
   except Exception as e:reason=reason or('OWNED_CLEANUP_SCAN_FAILED: '+str(e))
   for key,q in sorted(known.items(),key=lambda x:x[1]['depth'],reverse=True):
    try:
     now=linux_stat(q['pid']);require_birth(now,q['startTicks'])
     if now['state']!='Z':signal.pidfd_send_signal(fds[key],signal.SIGKILL if signalled else signal.SIGTERM)
    except(FileNotFoundError,ProcessLookupError):pass
    except Exception as e:reason=reason or('OWNED_CLEANUP_FAILED: '+str(e))
   signalled=True
   try:reap_root()
   except ChildProcessError:pass
   # Reap only other owned adopted children after preserving root wait4.
   for q in list(known.values()):
    if q['pid']==p.pid:continue
    try:os.waitpid(q['pid'],os.WNOHANG)
    except ChildProcessError:pass
   live=[]
   for q in known.values():
    try:
     now=linux_stat(q['pid'])
     if now['startTicks']==q['startTicks']:live.append(now)
    except(FileNotFoundError,ProcessLookupError):pass
   if not live and root_code is not None:break
   time.sleep(.05)
  else:reason=reason or'OWNED_DESCENDANTS_NOT_GONE'
  for fd in fds.values():os.close(fd)
 if ru is None:reason=reason or'ROOT_FINAL_RUSAGE_MISSING'
 else:
  upper=int(ru.ru_maxrss)*1024;state['finalWait4RSSUpperBoundBytes']=upper;state['finalWait4NotAssumedRootOnly']=True
  if upper>LIMIT and peak<=LIMIT:reason=reason or'RSS_FINAL_UPPER_BOUND_UNATTRIBUTED_FAIL_CLOSED'
 if peak>LIMIT:reason=reason or'RSS_ROOT_HIGH_WATER_EXCEEDED'
 if root_code!=0:reason=reason or('ORIGINAL_TARGET_EXIT_'+str(root_code))
 if not samples:reason=reason or'NO_LIVE_ROOT_RSS_SAMPLE'
 state.update(cleanup='GONE'if not live else'FAIL',finalRusageAttribution='root RSS measured directly; descendant-inclusive upper bound can reject uncertain fast exit, never reported as root overflow',automaticRetry=False)
 snapshot('FAIL'if reason else'PASS');return 1 if reason else 0

class Win:
 def __init__(self):
  self.k=ctypes.WinDLL('kernel32',use_last_error=True);self.ps=ctypes.WinDLL('psapi',use_last_error=True)
  self.k.GetCurrentProcess.restype=W.HANDLE;self.k.CreateJobObjectW.restype=W.HANDLE
  self.k.CreateJobObjectW.argtypes=[ctypes.c_void_p,W.LPCWSTR]
  self.k.AssignProcessToJobObject.argtypes=[W.HANDLE,W.HANDLE];self.k.SetInformationJobObject.argtypes=[W.HANDLE,ctypes.c_int,ctypes.c_void_p,W.DWORD]
  self.k.QueryInformationJobObject.argtypes=[W.HANDLE,ctypes.c_int,ctypes.c_void_p,W.DWORD,ctypes.c_void_p]
  self.k.TerminateJobObject.argtypes=[W.HANDLE,W.UINT];self.k.CloseHandle.argtypes=[W.HANDLE]
  self.k.GetProcessAffinityMask.argtypes=[W.HANDLE,ctypes.POINTER(ctypes.c_size_t),ctypes.POINTER(ctypes.c_size_t)]
  self.k.GetProcessTimes.argtypes=[W.HANDLE,ctypes.POINTER(W.FILETIME),ctypes.POINTER(W.FILETIME),ctypes.POINTER(W.FILETIME),ctypes.POINTER(W.FILETIME)]
  self.ps.GetProcessMemoryInfo.argtypes=[W.HANDLE,ctypes.c_void_p,W.DWORD]
  self.k.OpenProcess.argtypes=[W.DWORD,W.BOOL,W.DWORD];self.k.OpenProcess.restype=W.HANDLE
  self.k.IsProcessInJob.argtypes=[W.HANDLE,W.HANDLE,ctypes.POINTER(W.BOOL)];self.k.IsProcessInJob.restype=W.BOOL
  self.k.WaitForSingleObject.argtypes=[W.HANDLE,W.DWORD];self.k.WaitForSingleObject.restype=W.DWORD
 def need(self,ok,label):
  if not ok:raise OSError(ctypes.get_last_error(),label)
 def mask(self,h):
  p=ctypes.c_size_t();s=ctypes.c_size_t();self.need(self.k.GetProcessAffinityMask(h,ctypes.byref(p),ctypes.byref(s)),'Actual Windows CPU mask unavailable')
  if p.value.bit_count()!=2:raise RuntimeError('Exactly two actual Windows CPUs required before target launch')
  return p.value
 def birth(self,h):
  a,b,c,d=W.FILETIME(),W.FILETIME(),W.FILETIME(),W.FILETIME();self.need(self.k.GetProcessTimes(h,ctypes.byref(a),ctypes.byref(b),ctypes.byref(c),ctypes.byref(d)),'Windows process birth unavailable')
  return str(((a.dwHighDateTime<<32)|a.dwLowDateTime)+504911232000000000)
 def memory(self,h):
  class Counters(ctypes.Structure):_fields_=[('cb',W.DWORD),('PageFaultCount',W.DWORD),*[(n,ctypes.c_size_t)for n in['PeakWorkingSetSize','WorkingSetSize','QuotaPeakPagedPoolUsage','QuotaPagedPoolUsage','QuotaPeakNonPagedPoolUsage','QuotaNonPagedPoolUsage','PagefileUsage','PeakPagefileUsage']]]
  m=Counters();m.cb=ctypes.sizeof(m);self.need(self.ps.GetProcessMemoryInfo(h,ctypes.byref(m),m.cb),'Actual Windows RSS/HWM query failed');return max(m.WorkingSetSize,m.PeakWorkingSetSize)
 def job(self):
  class Basic(ctypes.Structure):_fields_=[('PerProcessUserTimeLimit',ctypes.c_longlong),('PerJobUserTimeLimit',ctypes.c_longlong),('LimitFlags',W.DWORD),('MinimumWorkingSetSize',ctypes.c_size_t),('MaximumWorkingSetSize',ctypes.c_size_t),('ActiveProcessLimit',W.DWORD),('Affinity',ctypes.c_size_t),('PriorityClass',W.DWORD),('SchedulingClass',W.DWORD)]
  class IO(ctypes.Structure):_fields_=[(n,ctypes.c_ulonglong)for n in['ReadOperationCount','WriteOperationCount','OtherOperationCount','ReadTransferCount','WriteTransferCount','OtherTransferCount']]
  class Extended(ctypes.Structure):_fields_=[('BasicLimitInformation',Basic),('IoInfo',IO),*[(n,ctypes.c_size_t)for n in['ProcessMemoryLimit','JobMemoryLimit','PeakProcessMemoryUsed','PeakJobMemoryUsed']]]
  h=self.k.CreateJobObjectW(None,None);self.need(h,'Owned Windows job unavailable');limits=Extended();limits.BasicLimitInformation.LimitFlags=0x2000
  self.need(self.k.SetInformationJobObject(h,9,ctypes.byref(limits),ctypes.sizeof(limits)),'Owned kill-on-close unavailable');return h
 def active(self,h):
  class Accounting(ctypes.Structure):_fields_=[(n,ctypes.c_longlong)for n in['TotalUserTime','TotalKernelTime','ThisPeriodTotalUserTime','ThisPeriodTotalKernelTime']]+[(n,W.DWORD)for n in['TotalPageFaultCount','TotalProcesses','ActiveProcesses','TotalTerminatedProcesses']]
  a=Accounting();self.need(self.k.QueryInformationJobObject(h,1,ctypes.byref(a),ctypes.sizeof(a),None),'Owned job accounting unavailable');return a.ActiveProcesses
 def job_pids(self,job):
  # Query the owned job itself, including child jobs; no parent-PID inference.
  capacity=16
  while 8+capacity*ctypes.sizeof(ctypes.c_size_t)<=1048576:
   data=ctypes.create_string_buffer(8+capacity*ctypes.sizeof(ctypes.c_size_t));written=W.DWORD()
   ok=self.k.QueryInformationJobObject(job,3,data,ctypes.sizeof(data),ctypes.byref(written))
   if not ok:
    error=ctypes.get_last_error()
    if error==234:capacity*=2;continue
    raise OSError(error,'Owned job process list unavailable')
   assigned=W.DWORD.from_buffer(data,0).value;count=W.DWORD.from_buffer(data,4).value
   if count>capacity:raise RuntimeError('Owned job PID list exceeds actual buffer')
   if count<assigned:capacity=max(capacity*2,assigned);continue
   pids=list((ctypes.c_size_t*count).from_buffer(data,8))
   if any(pid<=0 for pid in pids)or len(set(pids))!=len(pids):raise RuntimeError('Owned job returned invalid process identifiers')
   return pids
  raise RuntimeError('Owned job PID metadata exceeds original1MiB receipt bound')
 def process_wait(self,handle):
  result=self.k.WaitForSingleObject(handle,0)
  if result not in[0,258]:raise OSError(ctypes.get_last_error(),'Owned retained process wait unavailable')
  return result
 def job_member_handle(self,job,pid):
  handle=self.k.OpenProcess(0x00100000|0x1000,False,pid)
  if not handle:
   error=ctypes.get_last_error()
   # A process can exit between kernel enumeration and OpenProcess. No record
   # is fabricated; a still-enumerated inaccessible member fails closed.
   if pid not in self.job_pids(job):return None
   raise OSError(error,'Owned job member handle unavailable')
  try:
   member=W.BOOL();self.need(self.k.IsProcessInJob(handle,job,ctypes.byref(member)),'Owned exact-job membership query unavailable')
   if not member.value:self.k.CloseHandle(handle);return None
   birth=self.birth(handle);wait=self.process_wait(handle)
   return handle,dict(pid=pid,startTicks=birth,source='KERNEL_OWNED_JOB_HANDLE',exactJobMembership=True,observedAlive=wait==258)
  except Exception:self.k.CloseHandle(handle);raise

def win_worker(c):
 w=Win();mask=w.mask(w.k.GetCurrentProcess());state=dict(schema=1,platform='win32',status='READY',scope='OWNED_NODE_RSS',cpuMask=str(mask),kernelMemoryCeiling=False,summedChromeRSS=False)
 if sys.stdin.readline().strip()!='LAUNCH':raise RuntimeError('Windows original launch gate required')
 if remaining(c)<=0:raise RuntimeError('Original deadline consumed before target launch')
 threading.Thread(target=command_reader,daemon=True).start();end=time.monotonic()+remaining(c);p=subprocess.Popen([c['exe'],*c['args']],cwd=c['cwd'],stdin=subprocess.DEVNULL);h=W.HANDLE(int(p._handle));birth=w.birth(h);peak=0;samples=0;reason=None;last=0
 state['target']=dict(pid=p.pid,startTicks=birth)
 try:
  while p.poll()is None:
   if w.birth(h)!=birth or w.mask(h)!=mask:raise RuntimeError('Actual original target birth/CPU changed')
   peak=max(peak,w.memory(h));samples+=1
   if peak>LIMIT:reason='RSS_ROOT_HIGH_WATER_EXCEEDED';break
   if STOP.is_set():reason='OWNED_PARENT_ABORT';break
   if time.monotonic()>=end:reason='ORIGINAL_STAGE_DEADLINE';break
   if time.monotonic()-last>=.1:state.update(status='RUNNING',observedRootPeakRSSBytes=peak,rootSamples=samples);save(c['workerState'],state);last=time.monotonic()
   time.sleep(.025)
 except Exception as e:reason=reason or('OWNED_OBSERVER_FAILED: '+str(e))
 finally:
  if p.poll()is None:p.kill()
  try:p.wait(timeout=2)
  except subprocess.TimeoutExpired:reason=reason or'ORIGINAL_TARGET_NOT_GONE'
  try:peak=max(peak,w.memory(h))
  except Exception as e:reason=reason or('ROOT_FINAL_HIGH_WATER_UNAVAILABLE: '+str(e))
 if peak>LIMIT:reason=reason or'RSS_ROOT_HIGH_WATER_EXCEEDED'
 if p.returncode!=0:reason=reason or('ORIGINAL_TARGET_EXIT_'+str(p.returncode))
 if not samples:reason=reason or'NO_LIVE_ROOT_RSS_SAMPLE'
 state.update(status='WORKER_DONE',result='FAIL'if reason else'PASS',rootExitCode=p.returncode,error=reason,observedRootPeakRSSBytes=peak,rootSamples=samples)
 save(c['workerState'],state);return 1 if reason else 0
def win_guardian(c,config):
 w=Win();mask=w.mask(w.k.GetCurrentProcess());birth=w.birth(w.k.GetCurrentProcess())
 try:require_birth(dict(startTicks=birth),str(int(birth)+1));raise RuntimeError('Stale Windows birth probe did not reject')
 except RuntimeError as e:
  if not str(e).startswith('Owned birth changed'):raise
 state=dict(schema=1,platform='win32',status='READY',scope='OWNED_NODE_RSS',supervisor=dict(pid=os.getpid(),startTicks=birth),cpuMask=str(mask),staleBirthRejected=True,kernelMemoryCeiling=False,summedChromeRSS=False)
 save(c['state'],state)
 if sys.stdin.readline().strip()!='LAUNCH':raise RuntimeError('Original parent launch gate required')
 if remaining(c)<=0:raise RuntimeError('Original deadline consumed before owned worker launch')
 threading.Thread(target=command_reader,daemon=True).start();job=w.job();worker=None;reason=None;last=None;end=time.monotonic()+remaining(c)
 job_records={};job_handles={};state['jobProcessBirths']=[];state['jobObservationSamples']=0
 def remember_job_members():
  state['jobObservationSamples']+=1
  for pid in w.job_pids(job):
   if any(key[0]==pid and w.process_wait(handle)==258 for key,handle in job_handles.items()):continue
   found=w.job_member_handle(job,pid)
   if found is None:continue
   handle,row=found;key=(pid,row['startTicks'])
   if key in job_handles:w.k.CloseHandle(handle)
   else:job_handles[key]=handle;job_records[key]=row
  state['jobProcessBirths']=list(job_records.values())
 try:
  worker=subprocess.Popen([sys.executable,str(Path(__file__).resolve()),config,'--win-worker'],stdin=subprocess.PIPE)
  w.need(w.k.AssignProcessToJobObject(job,W.HANDLE(int(worker._handle))),'Owned worker job assignment unavailable; original target not launched')
  worker.stdin.write(b'LAUNCH\n');worker.stdin.flush()
  while worker.poll()is None:
   remember_job_members()
   q=Path(c['workerState'])
   if q.exists():
    current=read_receipt(q)
    if current!=last:state.update(current);state['ownedJobAssignedBeforeTarget']=True;save(c['state'],state);last=current
   if STOP.is_set()or time.monotonic()>=end:
    reason='OWNED_PARENT_ABORT'if STOP.is_set()else'ORIGINAL_STAGE_DEADLINE'
    try:
     worker.stdin.write(b'ABORT\n');worker.stdin.flush();state['shutdownNotification']=dict(command='ABORT',delivered=True)
    except OSError as error:
     state['shutdownNotification']=dict(command='ABORT',delivered=False,type=type(error).__name__,errno=error.errno,winerror=getattr(error,'winerror',None),error=str(error)[:1024])
     # The deadline/parent abort already requires the job cleanup below. Windows
     # BufferedWriter.flush on a closed pipe can raise EINVAL, not BrokenPipeError.
     if not isinstance(error,BrokenPipeError)and not(os.name=='nt'and error.errno==22):raise
    try:worker.wait(timeout=.5)
    except subprocess.TimeoutExpired:pass
    break
   time.sleep(.025)
 finally:
  # Original job termination remains mandatory; retained handles only observe.
  try:
   if w.active(job):w.need(w.k.TerminateJobObject(job,1),'Owned job termination failed')
   if worker:
    try:worker.wait(timeout=2)
    except subprocess.TimeoutExpired:reason=reason or'OWNED_WORKER_NOT_GONE'
   until=time.monotonic()+2
   while time.monotonic()<until and(w.active(job)or any(w.process_wait(h)==258 for h in job_handles.values())):time.sleep(.025)
   active=w.active(job)
   for key,handle in job_handles.items():
    wait=w.process_wait(handle);job_records[key].update(finalWait=wait,gone=wait==0)
   state['jobProcessBirths']=list(job_records.values());state['jobMembersGONE']=all(row['gone']for row in job_records.values())
   if not state['jobMembersGONE']:reason=reason or'OWNED_JOB_MEMBER_HANDLE_NOT_GONE'
  finally:
   for handle in job_handles.values():w.k.CloseHandle(handle)
   w.k.CloseHandle(job)
 if Path(c['workerState']).exists():state.update(read_receipt(c['workerState']))
 if active:reason=reason or'OWNED_JOB_DESCENDANTS_NOT_GONE'
 reason=reason or state.get('error')
 if state.get('result')!='PASS':reason=reason or'ORIGINAL_WORKER_RESULT_MISSING_OR_FAILED'
 state.update(status='FAIL'if reason else'PASS',error=reason,cleanup='GONE'if not active else'FAIL',ownedJobAssignedBeforeTarget=True,automaticRetry=False)
 save(c['state'],state);return 1 if reason else 0
def main():
 config=sys.argv[1];c=json.loads(Path(config).read_text(encoding='utf8'));worker=len(sys.argv)==3 and sys.argv[2]=='--win-worker'
 if worker:
  # Parent already validated fresh output paths; worker may observe guardian state.
  return win_worker(c)
 if sys.stdin.readline().strip()!='INIT':raise RuntimeError('Original owner preflight gate required')
 check_config(c)
 if sys.platform=='linux':raise RuntimeError('OWNED_STAGE_NOT_ARMED: Linux supervisor-loss descendant cleanup is unproven; original target not launched')
 if sys.platform=='win32':return win_guardian(c,config)
 raise RuntimeError('No verified owned process backend for '+sys.platform)
if __name__=='__main__':
 try:sys.exit(main())
 except Exception as e:
  failure=dict(schema=1,platform=sys.platform,status='FAIL',result='FAIL',error='OWNED_SUPERVISOR_FAILED: '+str(e),cleanup='UNVERIFIED',failureType=type(e).__name__,failureErrno=getattr(e,'errno',None),failureWinerror=getattr(e,'winerror',None),failureTraceback=traceback.format_exc()[-16384:])
  try:
   c=json.loads(Path(sys.argv[1]).read_text());save(c['workerState']if len(sys.argv)==3 else c['state'],failure)
  except Exception:pass
  sys.exit(1)
