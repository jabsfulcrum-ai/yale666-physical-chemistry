export const layout={"cell": [-2.45, 0.43, 0.42, 4.36, 4.08, 0, 0, 0], "dial": [1.966, 0.27, 0.65, 5.556, 3.873, 0, 0, 0], "panel": [-2.45, -1.48, 0.67, 4.264, 1.751, 0, 0, 0], "front": [0, 0, 0, 9.85, 5.97, 0, 0, 0], "full": [0, 0, 0, 10.84, 6.59, 13, 8, 0.2]},stops=[[0, "等能双态概率仪", "两个状态等能且各占一半机会。分度轮选择第一态的占据数 M，灯列比较不同 M 的概率。"], [3, "N = 10", "每一项都是组合数除以全部二进制序列数。"], [4, "读数", "上方曲线按峰高归一。右尺给相对峰值，下方刻度为 M/N。"], [9, "N = 20", "峰落在一半，左右端是唯一序列。"], [12, "复位", "分度轮一整圈对应所有粒子从第二态转入第一态。"], [17, "N = 100", "相对峰距相同时，粒子数越多，概率越集中。"], [19, "比较", "主峰更窄不表示恰好在峰上的概率趋于一。"]],key="I / II / III　N = 10　/　N = 20　/　N = 100。两个状态等能且各占一半机会。分度轮选择第一态的占据数 M，灯列比较不同 M 的概率。"
export function motion(z,u,m,t){return {disc:-z.a*2*Math.PI,moveXread:4.36*z.a,moveYmarker:2.35*z.b}}
export function tracer(i,z,t,f){// A dedicated foreground sample follows the cursor even when N > 60.
// The other points stay on the same fixed probability grid while scrubbing.
if(i===61)return [.006+4.36*z.a,-.9+2.35*z.b,.79,0,1.52]
const count=Math.min(60,z.N)
if(i>count)return [0,0,0,2,0]
const j=Math.round(z.N*i/count)
return [.006+4.36*j/z.N,-.9+2.35*z.prob(j)/z.B,.629,1,j===z.M?0:1.02]}
