[English](../README.md) · [简体中文](../README.zh-CN.md)

# Release checks · 发布检查

1. Run `node scripts/package.cjs` with Node.js 18+ from the repository root. 在仓库根目录运行该命令，离线版生成于 `dist/MoneyAtlas-17.html`。
2. Follow the [browser checks](../tests/README.md). Open the standalone file offline and switch languages at step 04. 断网打开单文件，确认第 04 步切换语言后仍显示两笔余额变化。
3. Verify both README images and the [image register](../RIGHTS.md). 核对双语封面、[图像登记](../RIGHTS.zh-CN.md)、页脚许可及外部资料链接。
4. For a static preview, serve only index.html, atlas.css, atlas.js, wire.js, business.js, card.js, routes.js, ledger.js, clearing.js, data.js, systems.js, discover.js and assets/ in the same directory layout. 静态托管仅需上述文件，保留相对路径。在子目录下验证两个图像与脚本均可加载。
5. Before publishing, confirm the host, audience and artwork permissions. Record the deployed commit and retain the prior build for rollback. 发布前确认托管平台、访问范围及图像权限，记录提交版本并保留上一版以备回退。

Packaging does not deploy the site. 打包不会自动部署。


## Round two · 第二轮

GitHub Pages target · main / (root). Check `#/zh/systems/9` and `#/en/systems/15` after deployment. Links restore language and section, leaving inputs at defaults on reload. 检查中文贷款专题和英文地图。直达链接保留语言和栏目，刷新后实验值恢复默认。


Batch 17 · Verify `#/zh/explore`, `#/en/wire/4` and `#/zh/systems/15/6` on Pages. 第 17 批上线后核验中文目录、英文汇款第 4 步和 CIPS 地图点位。