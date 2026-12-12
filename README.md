# maze-game — Neon Maze Escape

![badge](https://make.fun/badge/best-maze-game-20261212-1200.svg)
![rank](https://make.fun/badge/best-maze-game-20261212-1200/ynn967555/maze-game/rank.svg)
![reward](https://make.fun/badge/best-maze-game-20261212-1200/ynn967555/maze-game/reward.svg)

[比赛](https://make.fun/bounty/best-maze-game-20261212-1200)

一款可在浏览器中直接游玩的霓虹风格迷宫小游戏。每次开局都会随机生成一座 15×15 的迷宫，玩家从左上角出发，穿过通道到达右下角的金色星星即可获胜。游戏会记录步数与用时，挑战自己用更少的步数、更短的时间走出迷宫。

## 比赛链接

- [比赛](https://make.fun/bounty/best-maze-game-20261212-1200)
- 参赛作品仓库：https://github.com/ynn967555/maze-game
- 游戏入口文件：[index.html](index.html)（下载后用浏览器打开即可游玩）

## 截图

> 游戏画面：深色背景上的霓虹迷宫，玩家为青色小圆点，目标为右下角的金色星星 ★，顶部显示步数（Steps）与计时（Time）。
>
> 仓库暂未附带截图图片文件；打开 [index.html](index.html) 即可看到实际游戏画面。

```text
┌──────────────────────────────┐
│ ●                            │
│   ═══╦═══════╦══════         │
│      ║       ║      ═════    │
│   ═══╩═══    ║          ║    │
│          ════╩══════    ║    │
│   ════════════════      ║  ★ │
└──────────────────────────────┘
        Neon Maze Escape
```

## 玩法

1. 用浏览器打开 `index.html` 即可开始，无需安装任何依赖。
2. 使用方向键或 `W` / `A` / `S` / `D` 移动玩家（移动设备上可滑动屏幕移动）。
3. 从左上角出发，避开墙壁，走到右下角的金色星星 ★ 处获胜。
4. 页面顶部会显示当前步数与已用时间；获胜后会弹出提示并显示总步数和总用时。
5. 点击 **New Maze** 按钮可随机生成一座新迷宫，重新开始。

## 链接

- 仓库主页：https://github.com/ynn967555/maze-game
- 游戏文件：[index.html](index.html)（下载后用浏览器打开即可游玩）
- 源码参考：[main.ts](main.ts)
- 许可证：[LICENSE](LICENSE)

## 技术说明

- 纯 HTML / CSS / JavaScript 单文件实现（`index.html`），使用 Canvas 绘制迷宫。
- 迷宫由深度优先搜索（DFS）算法随机生成，每局地图都不同。
- `main.ts` 为 TypeScript 版本的迷宫生成逻辑参考。

## 许可证

本项目采用 MIT 许可证，详见 [LICENSE](LICENSE)。
