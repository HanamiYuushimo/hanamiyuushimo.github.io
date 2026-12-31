/**
 * 友情链接数据配置（结构与 Mizuki 同款，便于互相迁移）。
 * 用于管理友情链接页面的数据：src/pages/friends.astro → organisms/FriendSection。
 *
 * 添加友链：在 friendsData 中追加一项即可，页面 / 筛选标签自动生成。
 * tags 会聚合为页面顶部的筛选 chip（OR 命中：选中多个标签时命中任一即显示）。
 */
export interface FriendItem {
	id: number;
	title: string;
	imgurl: string;
	desc: string;
	siteurl: string;
	tags: string[];
}

// 友情链接数据
export const friendsData: FriendItem[] = [
	{
		id: 1,
		title: "Cascade Kobayashi",
		imgurl: "https://cascade.moe/images/avatar.webp",
		desc: "工程师猫娘",
		siteurl: "https://cascade.moe/",
		tags: ["Blog", "Tech"],
	},
	{
		id: 2,
		title: "Seimo's Homepage",
		imgurl: "https://cdn.seimo.cn/avatar.jpg",
		desc: "不负热爱，奔赴山河。",
		siteurl: "https://seimo.cn/",
		tags: ["Blog", "Tech", "Life"],
	},
	{
		id: 3,
		title: "寒川詩音",
		imgurl: "https://blog.shion-nya.moe/wp-content/img/avatar.jpg",
		desc: "只是一隻被貓娘養大的狐娘",
		siteurl: "https://blog.shion-nya.moe/",
		tags: ["Blog", "Tech"],
	},
	{
		id: 4,
		title: "小倖的窝",
		imgurl: "https://s2.loli.net/2023/10/03/E8e4YQbA1ZdDzau.png",
		desc: "甜品和猫，缺一不可",
		siteurl: "https://nanakumo.github.io",
		tags: ["Blog", "Life"],
	},
];

// 获取所有友情链接数据（稳定顺序，测试可复现）
export function getFriendsList(): FriendItem[] {
	return friendsData;
}

// 获取随机排序的友情链接数据（避免固定排序，按需使用）
export function getShuffledFriendsList(): FriendItem[] {
	const shuffled = [...friendsData];
	for (let i = shuffled.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
	}
	return shuffled;
}
