// 修改这里即可更新菜单。照片可选，放在 images/ 中并填写 image；未配照片时显示文字封面。
// SendKey 请在页面「通知设置」中填写，不要写进这个文件。
window.FAMILY_MENU = {
  title: "橘橘大王的御膳房",
  categories: ["全部", "牛肉", "鸡肉排骨", "海鲜", "小炒时蔬"],
  dishes: [
    { id: "pepper-beef", name: "小炒黄牛肉", category: "牛肉", image: "images/pepper-beef.jpg", description: "小炒一盘，记得多煮一点饭。", tag: "超下饭" },
    { id: "chili-beef-ribs", name: "辣皮子牛肋条", category: "牛肉", image: "images/chili-beef-ribs.jpg", description: "辣皮子焖牛肋条，软烂入味超香。", tag: "浓香软烂" },
    { id: "lotus-shoot-beef", name: "藕带炒牛肉", category: "牛肉", image: "images/lotus-shoot-beef.jpg", description: "脆嫩藕带配滑牛肉，酸辣又爽口。", tag: "脆嫩爽口" },
    { id: "beef-offal-pot", name: "牛腩牛杂煲", category: "牛肉", image: "images/beef-offal-pot.jpg", description: "咕嘟咕嘟一锅煲，配菜烫着吃。", tag: "热乎一锅" },
    { id: "jiaoma-chicken", name: "椒麻鸡", category: "鸡肉排骨", image: "images/jiaoma-chicken.jpg", description: "洋葱拌手撕鸡肉，麻香开胃停不下。", tag: "麻香开胃" },
    { id: "spicy-braised-ribs", name: "香辣烧排骨", category: "鸡肉排骨", image: "images/spicy-braised-ribs.jpg", description: "青红椒烧进浓汁里，连汤都想拌饭。", tag: "香辣下饭" },
    { id: "steamed-black-bean-ribs", name: "豉汁蒸排骨", category: "鸡肉排骨", image: "images/steamed-black-bean-ribs.jpg", description: "豉香蒸进肋排里，嫩滑又脱骨。", tag: "豉香滑嫩" },
    { id: "cuttlefish-rib-soup", name: "墨鱼排骨汤", category: "鸡肉排骨", image: "images/cuttlefish-rib-soup.jpg", description: "墨鱼干配排骨慢炖，汤鲜味又浓。", tag: "鲜美靓汤" },
    { id: "codonopsis-chicken-soup", name: "党参红枣炖鸡汤", category: "鸡肉排骨", image: "images/codonopsis-chicken-soup.jpg", description: "党参红枣炖金汤，趁热喝一碗补补。", tag: "滋补暖胃" },
    { id: "scallion-baby-squid", name: "葱爆小管", category: "海鲜", image: "images/scallion-baby-squid.jpg", description: "大火葱爆鲜小管，弹牙又鲜香。", tag: "鲜嫩弹牙" },
    { id: "garlic-vermicelli-cabbage", name: "蒜蓉粉丝娃娃菜", category: "小炒时蔬", image: "images/garlic-vermicelli-cabbage.jpg", description: "蒜蓉豉油蒸娃娃菜，粉丝吸满鲜汁。", tag: "蒜香清甜" },
    { id: "onion-pepper-eggs", name: "洋葱青椒炒鸡蛋", category: "小炒时蔬", image: "images/onion-pepper-eggs.jpg", description: "洋葱甜香配焦香鸡蛋，家常最可口。", tag: "焦香下饭" },
    { id: "pickled-mustard-beef", name: "酸菜炒牛肉", category: "牛肉", symbol: "牛", tone: "beef", description: "酸菜配牛肉，开胃又下饭。", tag: "酸香开胃" },
    { id: "pickled-radish-beef", name: "酸萝卜炒牛肉", category: "牛肉", symbol: "牛", tone: "beef", description: "脆脆酸萝卜，搭上鲜香牛肉。", tag: "酸爽一口" },
    { id: "braised-beef-shank", name: "卤牛腱子", category: "牛肉", symbol: "牛", tone: "beef", description: "卤香慢慢入味，切一盘上桌。", tag: "卤香十足" },
    { id: "spicy-potato-beef", name: "土豆炖牛肉（辣辣版）", category: "牛肉", symbol: "牛", tone: "beef", description: "土豆炖牛肉，今天要辣辣的。", tag: "辣辣版" },
    { id: "tomato-potato-beef", name: "土豆炖牛肉（番茄酸甜版）", category: "牛肉", symbol: "牛", tone: "beef", description: "番茄的酸甜，炖进土豆和牛肉。", tag: "番茄酸甜" },
    { id: "oil-fried-prawns", name: "油爆大虾", category: "海鲜", symbol: "虾", tone: "seafood", description: "大虾油爆出香，趁热上桌。", tag: "鲜香大虾" },
    { id: "sweet-sour-ribs", name: "糖醋排骨", category: "鸡肉排骨", symbol: "骨", tone: "meat", description: "酸酸甜甜，每一块都裹上汁。", tag: "酸甜口" },
    { id: "cola-chicken-wings", name: "可乐鸡翅", category: "鸡肉排骨", symbol: "鸡", tone: "meat", description: "收一收浓汁，鸡翅甜咸入味。", tag: "甜咸好味" },
    { id: "farmhouse-chicken", name: "农家一碗香（鸡腿肉版）", category: "鸡肉排骨", symbol: "鸡", tone: "meat", description: "用鸡腿肉，炒出一碗家常香。", tag: "鸡腿肉版" },
    { id: "pepper-ring-eggs", name: "青椒圈炒鸡蛋", category: "小炒时蔬", symbol: "蛋", tone: "greens", description: "青椒切成圈，和鸡蛋炒一盘。", tag: "家常小炒" },
    { id: "shredded-chicken", name: "韵味手撕鸡", category: "鸡肉排骨", symbol: "鸡", tone: "meat", description: "手撕鸡肉，拌出喜欢的韵味。", tag: "韵味十足" },
    { id: "garlic-scape-squid", name: "蒜苔鱿鱼须", category: "海鲜", symbol: "鱿", tone: "seafood", description: "蒜苔的脆，配鱿鱼须的鲜。", tag: "脆嫩鲜香" },
    { id: "garlic-scape-pork", name: "蒜苔炒肉末", category: "小炒时蔬", symbol: "肉", tone: "greens", description: "蒜苔和肉末，一勺拌进饭里。", tag: "拌饭好搭档" },
    { id: "sizzling-ribs", name: "啫啫排骨", category: "鸡肉排骨", symbol: "骨", tone: "meat", description: "啫啫声一响，排骨香气上桌。", tag: "热气腾腾" },
    { id: "corn-rib-soup", name: "玉米排骨汤", category: "鸡肉排骨", symbol: "汤", tone: "meat", description: "玉米和排骨，慢慢煲一锅汤。", tag: "暖暖喝汤" },
    { id: "torn-cabbage", name: "手撕包菜", category: "小炒时蔬", symbol: "菜", tone: "greens", description: "手撕一片片，大火快炒的香。", tag: "清脆下饭" },
    { id: "stir-fried-greens", name: "清炒鸡毛菜", category: "小炒时蔬", symbol: "菜", tone: "greens", description: "简单清炒，给这一餐添点绿。", tag: "清清爽爽" },
    { id: "baby-cabbage", name: "清炒娃娃菜", category: "小炒时蔬", symbol: "菜", tone: "greens", description: "清炒一盘，吃蔬菜本来的鲜甜。", tag: "清甜时蔬" }
  ]
};
