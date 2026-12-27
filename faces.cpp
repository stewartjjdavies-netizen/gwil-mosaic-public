// Read sticker permutations from daily_bank.py. Search from the last move
// backwards, tracking the sources of the eight visible non-centre stickers.
// Same-side turns collapse, opposite sides commute, a final B has no effect.
#include <cstdio>
#include <cstdint>
#include <algorithm>
constexpr int N=1679616; // 6^8
int perm[18][54],colour[54],remaining=N;
uint64_t first[N];
void search(const int *positions,int last,int left,uint64_t path){
 for(int m=0;m<18;m++){
  int f=m/3;
  if(f==last || (last%2==1 && f==last-1) || (last==6 && f==5))continue;
  uint64_t next=path*32+m+1;
  if(left==1){
   int index=0;
   for(int i=0;i<8;i++)index=6*index+colour[perm[m][positions[i]]];
   if(!first[index]){first[index]=next;--remaining;}
  }else{
   int p[8];
   for(int i=0;i<8;i++)p[i]=perm[m][positions[i]];
   search(p,f,left-1,next);
  }
  if(!remaining)return;
 }
}
int main(){
 int face[8];
 for(auto &v:colour)if(scanf("%d",&v)!=1)return 1;
 for(auto &v:face)if(scanf("%d",&v)!=1)return 1;
 for(auto &row:perm)for(auto &v:row)if(scanf("%d",&v)!=1)return 1;
 int solved=0;for(int i:face)solved=solved*6+colour[i];
 first[solved]=1;remaining--;
 for(int depth=1;remaining && depth<=8;depth++){
  int before=remaining;
  search(face,6,depth,0);
  fprintf(stderr,"%d turns: %d new, %d remaining\n",depth,before-remaining,remaining);
 }
 first[solved]=0;
 fwrite(first,sizeof(uint64_t),N,stdout);
 return remaining==124?0:1;
}
