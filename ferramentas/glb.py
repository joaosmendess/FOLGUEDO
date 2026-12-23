import json,struct,sys,base64
import numpy as np
CT={5120:np.int8,5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
class G:
    def __init__(s,p):
        b=open(p,'rb').read()
        if b[:4]==b'glTF':
            n=struct.unpack('<I',b[12:16])[0]; s.j=json.loads(b[20:20+n]); s.bufs=[b[20+n+8:]]
        else:
            s.j=json.loads(b); import os; s.bufs=[base64.b64decode(x['uri'].split(',')[1]) if x['uri'][:5]=='data:' else open(os.path.join(os.path.dirname(p),x['uri']),'rb').read() for x in s.j['buffers']]
    def acc(s,i):
        a=s.j['accessors'][i]; v=s.j['bufferViews'][a['bufferView']]; t=np.dtype(CT[a['componentType']]); n=NC[a['type']]; o=v.get('byteOffset',0)+a.get('byteOffset',0); st=v.get('byteStride',0); B=s.bufs[v.get('buffer',0)]
        if st and st!=t.itemsize*n: r=np.stack([np.frombuffer(B,t,n,o+k*st) for k in range(a['count'])])
        else: r=np.frombuffer(B,t,a['count']*n,o).reshape(a['count'],n)
        if a.get('normalized'): r=np.maximum(r.astype(np.float32)/np.iinfo(t).max,-1)
        return r
