#include <stdint.h>
// Exact cube search for solver/worker.js. Built by solver/build.sh. How it works: research/solver/README.md.
#define EX __attribute__((visibility("default")))
#ifdef __wasm__
#include <wasm_simd128.h>
typedef v128_t V;
#define PICK(t,i) wasm_i8x16_swizzle(t,i)
#define TOPS(v,n) wasm_i8x16_bitmask(wasm_i8x16_shl(v,n))
#define EACH(c) wasm_i8x16_splat(c)
#define AND wasm_v128_and
#define XOR wasm_v128_xor
#define ADD wasm_i8x16_add
#define SUB wasm_i8x16_sub
#define MIN wasm_u8x16_min
#define LOAD wasm_v128_load
#else
#include <tmmintrin.h>
typedef __m128i V;
#define PICK(t,i) _mm_shuffle_epi8(t,i)
#define TOPS(v,n) _mm_movemask_epi8(_mm_slli_epi16(v,n))
#define EACH(c) _mm_set1_epi8(c)
#define AND _mm_and_si128
#define XOR _mm_xor_si128
#define ADD _mm_add_epi8
#define SUB _mm_sub_epi8
#define MIN _mm_min_epu8
#define LOAD(p) _mm_loadu_si128((const __m128i*)(p))
#endif
static uint8_t*dist;static int32_t*cls;
static uint16_t *tm,*fm,*sm,*tc;static int hs[3];
static void learn(void);
EX void setup(uint8_t*a,int32_t*b,uint16_t*c){dist=a;cls=b;tm=c;fm=tm+2187*18;sm=fm+2048*18;tc=sm+495*18;int32_t*h=(int32_t*)(tc+2187*16);hs[0]=h[0];hs[1]=h[1];hs[2]=h[2];learn();}
typedef struct{int t[3],f[3],s[3];}N;static int cp[8],co[8],ep[12],eo[12];
static const int8_t Cp[6][8]={{3,0,1,2,4,5,6,7},{4,1,2,0,7,5,6,3},{1,5,2,3,0,4,6,7},{0,1,2,3,5,6,7,4},{0,2,6,3,4,1,5,7},{0,1,3,7,4,5,2,6}},Co[6][8]={{0},{2,0,0,1,1,0,0,2},{1,2,0,0,2,1,0,0},{0},{0,1,2,0,0,2,1,0},{0,0,1,2,0,0,2,1}},Ep[6][12]={{3,0,1,2,4,5,6,7,8,9,10,11},{8,1,2,3,11,5,6,7,4,9,10,0},{0,9,2,3,4,8,6,7,1,5,10,11},{0,1,2,3,5,6,7,4,8,9,10,11},{0,1,10,3,4,5,9,7,8,2,6,11},{0,1,2,11,4,5,6,10,8,9,3,7}},Eo[6][12]={{0},{0},{0,1,0,0,0,1,0,0,1,1,0,0},{0},{0},{0,0,0,1,0,0,0,1,0,0,1,1}};
static void quarter(int f){int a[8],b[8],c[12],d[12];for(int i=0;i<8;i++){a[i]=cp[Cp[f][i]];b[i]=(co[Cp[f][i]]+Co[f][i])%3;}for(int i=0;i<12;i++){c[i]=ep[Ep[f][i]];d[i]=(eo[Ep[f][i]]+Eo[f][i])&1;}for(int i=0;i<8;i++){cp[i]=a[i];co[i]=b[i];}for(int i=0;i<12;i++){ep[i]=c[i];eo[i]=d[i];}}
static uint8_t rm[3][18];static N root;static int scr[64],sn;static int sol[32],sl;
// Collecting mode keeps every route of the length being searched, up to the limit, instead of stopping at the first.
#define KEEP 1024
#define LONG 20
static uint8_t kept[KEEP*LONG];static int found,collect,faces=63;static uint32_t nodes;
static inline uint32_t spot(int t,int f,int s){int c=cls[s*2048+f];return (uint32_t)(c>>4)*2187u+tc[t*16+(c&15)];}
static inline int far(uint32_t i){return dist[i>>1]>>(4*(i&1))&15;}
static inline int H(const N*n,int a){return far(spot(n->t[a],n->f[a],n->s[a]));}
static inline void step(const N*n,N*o,int m,int a){int k=rm[a][m];o->t[a]=tm[n->t[a]*18+k];o->f[a]=fm[n->f[a]*18+k];o->s[a]=sm[n->s[a]*18+k];}
static int done(int len){for(int i=0;i<8;i++){cp[i]=i;co[i]=0;}for(int i=0;i<12;i++){ep[i]=i;eo[i]=0;}for(int i=0;i<sn;i++)for(int k=0;k<=scr[i]%3;k++)quarter(scr[i]/3);for(int i=0;i<len;i++)for(int k=0;k<=sol[i]%3;k++)quarter(sol[i]/3);for(int i=0;i<8;i++)if(cp[i]!=i||co[i])return 0;for(int i=0;i<12;i++)if(ep[i]!=i||eo[i])return 0;return 1;}

// The inverse of a position needs exactly as many turns, but the table often says more about one than the other, so look up both.
// It is held as pieces, one byte each (piece | orientation<<4), corners then edges, seen along each of the three axes.
typedef struct{V c[3],e[3];}I;static uint8_t back[18][2][16];static I iroot;
static uint16_t it[1<<16],jf[2048],js[4096];
static inline void turn(const I*n,I*o,int m,int a){const uint8_t(*b)[16]=back[rm[a][m]];V c=n->c[a],e=n->e[a],w=ADD(PICK(LOAD(b[0]),AND(c,EACH(15))),AND(c,EACH(48)));o->c[a]=MIN(w,SUB(w,EACH(48)));o->e[a]=XOR(PICK(LOAD(b[1]),AND(e,EACH(15))),AND(e,EACH(16)));}
static inline int kt(V c){return (TOPS(c,3)&255)|(TOPS(c,2)&255)<<8;}
static inline int kf(V e){return TOPS(e,3)&2047;}
static inline int ks(V e){return TOPS(e,4)&4095;}
// The table has its own numbering. Walk it and the pieces together once to learn which number is which.
static void still(void){for(int i=0;i<8;i++){cp[i]=i;co[i]=0;}for(int i=0;i<12;i++){ep[i]=i;eo[i]=0;}}
static void learn(void){
  for(int m=0;m<18;m++){still();for(int k=0;k<=2-m%3;k++)quarter(m/3);for(int i=0;i<16;i++)back[m][0][i]=back[m][1][i]=i;for(int i=0;i<8;i++)back[m][0][i]=cp[i]|co[i]<<4;for(int i=0;i<12;i++)back[m][1][i]=ep[i]|eo[i]<<4;}
  static uint16_t list[2187],from[2187];static uint8_t seen[2187];
  for(int kind=0;kind<3;kind++){
    const uint16_t*next=kind==0?tm:kind==1?fm:sm;const int size=kind==0?2187:kind==1?2048:495;uint16_t*map=kind==0?it:kind==1?jf:js;
    for(int i=0;i<size;i++)seen[i]=0;int n=1;list[0]=hs[kind];from[0]=0;seen[hs[kind]]=1;map[kind==2?3840:0]=hs[kind];static uint16_t key[2187];key[0]=kind==2?3840:0;
    for(int i=0;i<n;i++)for(int m=0;m<18;m++){int v=next[list[i]*18+m];if(seen[v])continue;seen[v]=1;
      int k=key[i];still();
      if(kind==0)for(int x=0;x<8;x++)co[x]=(k>>x&1)|(k>>(x+8)&1)<<1;
      else if(kind==1){int odd=0;for(int x=0;x<11;x++){eo[x]=k>>x&1;odd^=eo[x];}eo[11]=odd;}
      else for(int x=0,hi=8,lo=0;x<12;x++)ep[x]=k>>x&1?hi++:lo++;
      for(int q=0;q<=m%3;q++)quarter(m/3);k=0;
      if(kind==0)for(int x=0;x<8;x++)k|=(co[x]&1)<<x|(co[x]>>1)<<(x+8);
      else if(kind==1)for(int x=0;x<11;x++)k|=eo[x]<<x;
      else for(int x=0;x<12;x++)k|=(ep[x]>=8)<<x;
      key[n]=k;map[k]=v;list[n++]=v;}
  }
}
static int go(const N*n,const I*v,int left,int at,int last){
  if(!left){if(!done(at))return 0;sl=at;if(!collect)return 1;for(int i=0;i<at;i++)kept[found*LONG+i]=sol[i];return ++found==KEEP;}
  // Fetching from the table is the slow part. Each round asks for one distance for every turn still in play, so the waits overlap.
  N c[18];I w[18];uint32_t at0[18];uint8_t mv[18],top[18],low[18];int k=0; // 18 turns at the start, then 15 at most
  for(int f=0;f<6;f++){if(!(faces>>f&1)||f==last||(last>=3&&f==last-3))continue;for(int p=0;p<3;p++)mv[k++]=3*f+p;}
  nodes+=k;
  for(int round=0;round<6&&k;round++){
    int a=round%3,on=0;
    if(round<3)for(int i=0;i<k;i++){int m=mv[i];N*o=&c[m];step(n,o,m,a);at0[i]=spot(o->t[a],o->f[a],o->s[a]);}
    else for(int i=0;i<k;i++){I*o=&w[mv[i]];turn(v,o,mv[i],a);at0[i]=spot(it[kt(o->c[a])],jf[kf(o->e[a])],js[ks(o->e[a])]);}
    uint8_t h[18];for(int i=0;i<k;i++)h[i]=far(at0[i]);
    for(int i=0;i<k;i++){
      int m=mv[i],x=h[i];if(x>=left)continue;
      if(!a)top[m]=low[m]=x;else{if(x>top[m])top[m]=x;if(x<low[m])low[m]=x;}
      // Three equal distances mean one turn more, unless they are 0.
      if(a==2&&top[m]==low[m]&&x&&x+1>=left)continue;
      mv[on++]=m;
    }
    k=on;
  }
  for(int i=0;i<k;i++){int m=mv[i];sol[at]=m;if(go(&c[m],&w[m],left-1,at+1,m/3))return 1;}
  return 0;
}
static const uint8_t same[16]={0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15};
EX void begin(void){for(int m=0;m<18;m++){int f=m/3;rm[0][m]=m;for(int a=1;a<3;a++){f=f>=3?3+(f-2)%3:(f+1)%3;rm[a][m]=3*f+m%3;}}sn=0;for(int a=0;a<3;a++){root.t[a]=hs[0];root.f[a]=hs[1];root.s[a]=hs[2];iroot.c[a]=iroot.e[a]=LOAD(same);}}
EX void twist(int m){N o;I w;for(int a=0;a<3;a++){step(&root,&o,m,a);turn(&iroot,&w,m,a);}root=o;iroot=w;scr[sn++]=m;}

// Search in small pieces so the page can cancel: piece u of 324 fixes the first two turns.
EX void options(int f,int all){faces=f;collect=all;found=0;}
EX int whole(int d){nodes=0;return go(&root,&iroot,d,0,9);}EX uint32_t work(void){return nodes;}
EX int piece(int d,int u){int m[2]={u/18,u%18},f=m[0]/3,g=m[1]/3;if(!(faces>>f&1)||!(faces>>g&1)||g==f||(f>=3&&g==f-3))return 0;N a=root,b;I v=iroot,w;for(int i=0;i<2;i++){int top=0,low=15;for(int x=0;x<3;x++){step(&a,&b,m[i],x);turn(&v,&w,m[i],x);}a=b;v=w;for(int x=0;x<3;x++){int h=H(&a,x);if(h>top)top=h;if(h<low)low=h;}int left=d-1-i;if(top>left||(top&&top==low&&top+1>left))return 0;sol[i]=m[i];}return go(&a,&v,d-2,2,g);}
EX int count(void){return found;}EX uint8_t*routes(void){return kept;}EX int move(int i){return sol[i];}
