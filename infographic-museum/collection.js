/* Bibliographic records are shared by all figures from a publication. */
(() => {
  const by = {license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'};
  const papers = {
    "shiga-2015-three-networks": {
      "sourceType": "research-report",
      "sourceLabel": "調査報告",
      "year": 2015,
      "publishedMonth": 11,
      "study": "中山道沿いの方言調査",
      "authors": "小野原彩香",
      "paperTitle": "滋賀－岐阜県境方言調査報告",
      "journal": "2015年11月30日、著者保管の調査報告スライド"
    },
    "maibara-survey-2016": {
      "sourceType": "proceedings",
      "sourceLabel": "会議論文・予稿",
      "year": 2016,
      "publishedMonth": 10,
      "study": "県境の方言調査を地図で読む",
      "authors": "小野原彩香",
      "paperTitle": "言語の消失と獲得に関連する環境・社会的要因",
      "journal": "第25回地理情報システム学会学術研究発表大会、2016年10月、P-40、予稿2頁",
      "doi": "https://www.gisa-japan.org/content/files/conferences/2016/papers/P40.pdf#page=2",
      "sourceLinkLabel": "大会予稿の図1を見る"
    },
    "maibara-gain-loss-2016": {
      "sourceType": "poster",
      "sourceLabel": "学会ポスター",
      "year": 2016,
      "publishedMonth": 10,
      "study": "集落ごとに見る方言の獲得と消失",
      "authors": "小野原彩香",
      "paperTitle": "言語の消失と獲得に関連する環境・社会的要因",
      "journal": "第25回地理情報システム学会学術研究発表大会、P-40、2016年10月。ポスターセッション賞",
      "doi": "https://www.gisa-japan.org/awards/posters.html",
      "sourceLinkLabel": "学会の受賞記録"
    },
    "hbesj-2017-networks": {
      "sourceType": "poster",
      "sourceLabel": "学会ポスター",
      "year": 2017,
      "publishedMonth": 12,
      "study": "情動表現と行動表現の方言ネットワーク",
      "authors": "小野原彩香",
      "paperTitle": "日本列島における情動表現と行動表現についての系統復元と分岐メカニズム",
      "journal": "日本人間行動進化学会第10回大会、名古屋工業大学、2017年12月9〜10日、ポスターP22。著者保管の発表ポスター",
      "doi": "https://www.hbesj.org/wp-content/uploads/2018/04/HBESJ-2017-1_01.pdf#page=30",
      "sourceLinkLabel": "大会プログラム・発表要旨（P22）"
    },
    "hbesj-2018-trust": {
      "sourceType": "poster",
      "sourceLabel": "学会ポスター",
      "year": 2018,
      "publishedMonth": 12,
      "study": "アクセントと協力・協調行動",
      "authors": "小野原彩香",
      "paperTitle": "真似しにくい形質としてのアクセントの協力・協調行動における機能",
      "journal": "日本人間行動進化学会第11回大会、高知工科大学永国寺キャンパス、2018年12月1〜2日。著者保管の発表ポスター",
      "doi": "https://www.bs.s.u-tokyo.ac.jp/content/files/houkokusho/%E5%B9%B3%E6%88%9030%E5%B9%B4%E5%BA%A6%E5%B9%B4%E6%AC%A1%E5%A0%B1%E5%91%8A%E6%9B%B8.pdf#page=55",
      "sourceLinkLabel": "東京大学・年次報告書の発表記録"
    },
    "grammar-2019-networks": {
      "sourceType": "working-figure",
      "sourceLabel": "研究用作図",
      "year": 2019,
      "publishedMonth": 10,
      "study": "辞書と時代をまたぐ文法の網目",
      "authors": "小野原彩香（分析・作図）",
      "paperTitle": "文法（辞書＋古形態）分析結果",
      "journal": "2019年10月30日に作成者が送付した研究用図版"
    },
    "kashiwabara-accent-text": {
      "sourceType": "lecture",
      "sourceLabel": "講演資料",
      "year": 2020,
      "publishedMonth": 1,
      "study": "柏原で四つのアクセントを聞き比べる",
      "authors": "小野原彩香",
      "paperTitle": "方言はヒトにとって、どんな役割を担っているか？",
      "journal": "柏原生涯学習センター（滋賀県米原市）調査報告会、2020年1月25日"
    },
    rGis15: {
      sourceType: 'r-workshop', sourceLabel: 'R勉強会', authors: '小野原彩香', year: 2011, publishedMonth: 7,
      study: 'アンカラの火災地点を描く', paperTitle: 'GIS＋R勉強会 第15回チュートリアル',
      journal: '2011年7月23日、著者保管の当日配布資料「R-tips.xls」spatialシート。原データは「Fires in Ankara, Capital City of Turkey」',
      tourNote: 'アンカラの火災地点を使い、点の色を属性値と観測年に割り当てた二通りの地図を見比べます。'
    },
    rQgis9: {
      "sourceType": "r-workshop",
      "sourceLabel": "R勉強会",
      "authors": "小野原彩香",
      "year": 2011,
      "publishedMonth": 2,
      "study": "点の散らばりをRで測る",
      "paperTitle": "QGIS+R勉強会第9回",
      "journal": "QGIS+R勉強会 第9回、2011年2月4日。著者保管の配布スライド",
      "tourNote": "点を赤い線で区切り、各区画に入った個数を、一様な分布から予想される個数と比べます。"
    },
    rGis12: {
      "sourceType": "r-workshop",
      "sourceLabel": "R勉強会",
      "authors": "小野原彩香",
      "year": 2011,
      "publishedMonth": 3,
      "study": "岐阜の方言を分類する",
      "paperTitle": "クラスタリング結果比較と地形がコミュニケーションに及ぼす影響の度合いを知る為の分析",
      "journal": "GIS＋R勉強会 第12回、同志社大学、2011年3月25日。著者保管の改訂版スライド",
      "tourNote": "分類法を替えると岐阜の方言地図がどう変わるか、色の境目とシルエット幅で見比べます。"
    },
    rGis13: {
      "sourceType": "r-workshop",
      "sourceLabel": "R勉強会",
      "authors": "小野原彩香",
      "year": 2011,
      "publishedMonth": 5,
      "study": "岐阜県徳山村・戸入の集落特性",
      "paperTitle": "岐阜県徳山村戸入集落の集落特性の抽出方法について",
      "journal": "GIS＋R勉強会 第13回、同志社大学寒梅館、2011年5月11日。著者保管の発表スライド",
      "tourNote": "岐阜県の調査地点を地図に戻し、方言の分類と集落の位置の関係をたどります。"
    },
    rOsaka: {
      "sourceType": "r-workshop",
      "sourceLabel": "R勉強会",
      "authors": "小野原彩香",
      "year": 2012,
      "publishedMonth": 2,
      "study": "「ものもらい」の方言ネットワーク",
      "paperTitle": "Rで方言のネットワーク分析",
      "journal": "Osaka.R #7、大阪大学豊中キャンパス、2012年2月12日。著者保管の発表資料",
      "tourNote": "同じ症状をどう呼ぶか。二系統の呼称を併用する地点を結び、語形にもとづく線を地図に重ねます。",
      "doi": "https://www.slideshare.net/slideshow/r-11532674/11532674",
      "sourceLinkLabel": "発表スライドを見る（SlideShare）",
      "dataUrl": "https://mmsrv.ninjal.ac.jp/laj_map/data/LAJ_112.html"
    },
    rKyotanabe: {
      "sourceType": "r-workshop",
      "sourceLabel": "R勉強会",
      "authors": "小野原彩香",
      "year": 2012,
      "publishedMonth": 5,
      "study": "揖斐川上流、集落を結ぶ三つの方法",
      "paperTitle": "方言と空間的自己回帰モデル",
      "journal": "Kyotanabe.R+ 第1回、同志社大学京田辺キャンパス、2012年5月12日。著者保管の配布スライド",
      "tourNote": "同じ18集落の位置から、近隣の定義だけを変えて三つのネットワークを描きます。"
    },
    gifuForum: {
      sourceType: 'proceedings', sourceLabel: '会議論文・予稿', year: 2010, authors: '小野原彩香',
      paperTitle: '岐阜県方言語彙による仮想的文化領域抽出と語彙変化の方向 ―メタモデルとNormalized Compression Distanceを用いて―',
      journal: '学生・若手地理空間情報フォーラムin関西論文集、51–58頁、2010年11月'
    },
    ehbea2022: {
      sourceType: 'poster', sourceLabel: '学会ポスター', sourceLinkLabel: '発表記録（明治大学）',
      year: 2022, publishedMonth: 4, study: 'アクセントの系統と地理',
      tourNote: '日本列島を覆う691の格子点でアクセントの系統を推定し、樹の五つのまとまりと地図を色で結びます。',
      authors: 'Ayaka Onohara, Takuya Takahashi, Yasuo Ihara',
      paperTitle: 'Conditions for Japanese lexical-pitch accents to change from a complex to a simpler state',
      journal: 'EHBEA 2022、ライプツィヒ・オンライン、2022年4月。著者保管の発表ポスター',
      doi: 'https://www.mims.meiji.ac.jp/outline/hokoku/MIMSCMMA_hokoku_2022.pdf#page=103',
      license: '発表ポスターに一般向けの再利用条件の明記なし'
    },
    vineyard2023: {
      sourceType: 'poster', sourceLabel: '学会ポスター', sourceLinkLabel: '発表の書誌情報（J-GLOBAL）',
      year: 2023, publishedMonth: 10, study: '千曲川ワインバレーの栽培地',
      tourNote: '同じ土地を四通りに描き、条件を変えたときに栽培地の予測が広がる場所、縮む場所を見比べます。',
      authors: '岩崎亘典・田中聡久・小野原彩香・林和則・鹿取みゆき・小口高',
      paperTitle: '機械学習を用いたワイン用ブドウ栽培適地の推定',
      journal: '地理情報システム学会 第32回学術研究発表大会、P2-34、2023年10月29日。著者保管の発表ポスター。背景地図は地理院タイル',
      doi: 'https://jglobal.jst.go.jp/detail?JGLOBAL_ID=202402220471968477',
      license: '発表ポスターに一般向けの再利用条件の明記なし'
    },
    gisa2026: {
      sourceType: 'poster', sourceLabel: '学会ポスター', sourceLinkLabel: '学会の大会案内',
      year: 2026, publishedMonth: 11, study: '地理空間コマンドとAIの誤答',
      tourNote: '地名に対してAIが誤って選んだ座標系を赤い矢印で結び、誤りが集中する先を追います。',
      authors: '小野原彩香・岩崎亘典',
      paperTitle: '大規模言語モデルが生成する地理空間CLIコマンドの実行検証 ―応答の変動と実行環境への依存性―',
      journal: '地理情報システム学会 第35回学術研究発表大会、P2-26、2026年11月1日。著者保管の発表ポスター',
      doi: 'https://www.gisa-japan.org/topics_list/581.html', dataUrl: 'https://github.com/aonoa68/gisllm-bench',
      license: '発表ポスターに一般向けの再利用条件の明記なし'
    },
    masters: {
      sourceType: 'masters', sourceLabel: '修士論文',
      year: 2011, study: '岐阜の方言から文化の伝播を考える',
      tourNote: '岐阜県の方言調査地点を、ことばの似かよりに応じて平面に並べます。前年の学会発表で描いた網目と見比べられます。',
      authors: '小野原彩香',
      paperTitle: '岐阜県方言を基盤とした文化事象の流通・伝播メカニズム解明のための方法 ―文化のメタモデル設計と正規化圧縮距離を用いた文化流通・伝播の分析―',
      journal: '同志社大学大学院文化情報学研究科、2011年、著者保管の修士論文最終稿'
    },
    dissertation: {
      sourceType: 'thesis', sourceLabel: '博士論文', sourceLinkLabel: '博士論文の書誌情報',
      year: 2014, publishedMonth: 3, study: '言語変化と外言語的要素',
      tourNote: '小豆島のアクセント、揖斐川上流の語彙、旧徳山村の巡回路や慣習。方言どうしの似かよりを、地形や人の往来と重ねて読みます。',
      authors: '小野原彩香',
      paperTitle: '数理的アプローチからの言語変化と外言語的要素との関わりに関する研究',
      journal: '同志社大学大学院文化情報学研究科、博士（文化情報学）甲第656号、2014年3月22日学位授与',
      doi: 'https://doi.org/10.14988/di.2017.0000016166',
      license: 'リポジトリに一般向けの再利用条件の明記なし'
    },
    poster2025: {
      sourceType: 'poster', sourceLabel: '学会ポスター', sourceLinkLabel: '発表記録を開く（J-GLOBAL）',
      year: 2025, publishedMonth: 11, study: '場所の感情地図',
      tourNote: '棚田や雪室、卸売市場など、研究で扱う場所の組み合わせをネットワークで読みます。',
      authors: '小野原彩香・大内啓樹',
      paperTitle: '場所の感情地図 ― テキスト埋め込みと空間的近接性による環境段階モデルの検証 ―',
      journal: '地理情報システム学会 第34回学術研究発表大会、P1-25、富山大学、2025年11月1日。著者所蔵の発表ポスターより',
      doi: 'https://jglobal.jst.go.jp/detail?JGLOBAL_ID=201701002465433748',
      license: '発表ポスターに一般向けの再利用条件の明記なし'
    },
    accent: {
      sourceType: 'journal', sourceLabel: '学術誌論文', sourceLinkLabel: '原論文を読む',
      ...by, year: 2024, study: '日本語アクセントの系統進化',
      tourNote: 'アクセントの分布図から、分岐の年代と祖先の位置を推定する系統解析へ進みます。',
      authors: 'Takuya Takahashi, Ayaka Onohara, Yasuo Ihara',
      paperTitle: 'Bayesian phylogenetic analysis of pitch-accent systems based on accentual class merger: a new method applied to Japanese dialects',
      journal: 'Journal of Language Evolution, 8(2), 169–191（2024年オンライン刊行）',
      doi: 'https://doi.org/10.1093/jole/lzae004', dataUrl: 'https://zenodo.org/records/11154180'
    },
    tatara: {
      sourceType: 'proceedings', sourceLabel: '会議論文・予稿', sourceLinkLabel: '原論文を読む',
      ...by, year: 2026, study: 'たたら製鉄と草地の歴史地理',
      publishedMonth: 8,
      tourNote: '製鉄遺跡と草地の分布を重ね、斜面の傾きによって両者の関係がどう変わるかを読みます。',
      authors: 'Ayaka Onohara, Takatora Bito, Nobusuke Iwasaki',
      paperTitle: 'Examining the Relationship Between Tatara Iron Production and Grassland Distribution in Western Japan: An Open Geospatial Approach to Historical Landscape Analysis',
      journal: 'The International Archives of the Photogrammetry, Remote Sensing and Spatial Information Sciences, L-4/W1-2026, 205–211',
      doi: 'https://doi.org/10.5194/isprs-archives-L-4-W1-2026-205-2026', dataUrl: 'https://github.com/aonoa68/tatara-grassland-tottori'
    },
    emotion: {
      sourceType: 'proceedings', sourceLabel: '会議論文・予稿', sourceLinkLabel: '原論文を読む',
      year: 2026, study: '文化進化と場所の感情',
      publishedMonth: 4,
      tourNote: '環境ごとの感情を、生成モデルの設計図、参加者の回答、シミュレーションの軌跡から見ます。',
      authors: 'Ayaka Onohara, Hiroki Ouchi',
      paperTitle: 'GAN-Based Modeling of Emotional Dynamics in Cultural Evolution and Niche Construction: An Integrated Empirical Approach',
      journal: 'Proceedings of the Workshop on Computation: Theory and Practice (WCTP 2025), 499–519',
      doi: 'https://doi.org/10.2991/978-94-6239-638-8_25', dataUrl: 'https://doi.org/10.5281/zenodo.16756127',
      license: 'CC BY-NC 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/'
    },
    gifu: {
      sourceType: 'proceedings', sourceLabel: '会議論文・予稿', sourceLinkLabel: '原論文を読む',
      year: 2010, study: '岐阜県の方言分布',
      tourNote: '枝先の番号は岐阜県の調査地点。110地点の方言の似かよりを網目として描いた図から歩き始めます。',
      authors: '小野原彩香・藤本悠',
      paperTitle: '方言分布から見た文化事象の流通と滞留 ― 岐阜県における方言分布の事例 ―',
      journal: '地理情報システム学会 第19回研究発表大会 講演論文集, 5C-1',
      doi: 'https://www.gisa-japan.org/content/files/conferences/proceedings/2010cd/papers/5C-1.pdf',
      license: '© 地理情報システム学会（著作者のサイトへの掲載）',
      licenseUrl: 'https://www.gisa-japan.org/content/files/copyright.pdf'
    },
    vineyard: {
      sourceType: 'proceedings', sourceLabel: '会議論文・予稿', sourceLinkLabel: '原論文を読む',
      ...by, year: 2022, study: 'ワイン用ブドウの栽培適地',
      tourNote: '山地と盆地が入り組む長野県を舞台に、気象観測地点からブドウ栽培の地域条件を見渡します。',
      authors: 'Nobusuke Iwasaki, Kazunori Hayashi, Toshihisa Tanaka, Miyuki Katori, Ayaka Onohara, Takashi Oguchi',
      paperTitle: 'Client-Side Web Mapping System for Vineyard Suitability Assessment',
      journal: 'The International Archives of the Photogrammetry, Remote Sensing and Spatial Information Sciences, XLVIII-4/W1-2022, 223–228',
      doi: 'https://doi.org/10.5194/isprs-archives-XLVIII-4-W1-2022-223-2022'
    }
  };
  const catalogue = [
    {
      "id": "shiga-2015-three-networks",
      "ext": "webp",
      "fig": "スライド15・17・18",
      "title": "中山道のことば、三つの網目",
      "category": "ネットワーク",
      "tint": "#dfdfef",
      "originalCaption": "語彙のNeighbor-net／文法のNeighbor-net／アクセントのNeighbor-net",
      "summary": "同じ街道沿いの方言を、語彙・文法・アクセントの三つの面から比べる。どの特徴を選ぶかで、集落を束ねる網目の形が変わる。",
      "tourNote": "岐阜と滋賀の県境を越え、中山道の集落で集めたことばの違いを三つの網目で見比べます。",
      "reading": "中山道沿いの31地点に、比較のため京都（西陣）と名古屋を加えた調査です。語彙162項目、文法79項目、アクセントの回答を、それぞれNeighbor-Netで可視化しました。枝の端には地点名が並びます。\n\n語彙の図で京都と名古屋を探し、ほかの二枚でも同じ地点をたどってみてください。中央の網目は、回答の似かよりを一通りの枝分かれだけでは表せない部分です。",
      "provenance": "2015年11月30日付の調査報告に掲載された三枚。作業フォルダに単独で残る「oogakiabcd_n_color.png」「oogaki_gram_abcdefghi2.png」「oogaki_accent_char_abcd.png」は、スライド15・17・18に貼られたPNGとそれぞれバイト単位で一致します。",
      "alt": "語彙・文法・アクセントの三枚のネットワーク。地点名を記した枝が、色分けした中央の網目から放射状に延びる。",
      "panels": [
        {
          "title": "語彙",
          "image": "assets/originals/shiga2015-lexicon.png",
          "alt": "調査地点の語彙の似かよりを、地名のついた枝と中央の色つきの網目で表した図。"
        },
        {
          "title": "文法",
          "image": "assets/originals/shiga2015-grammar.png",
          "alt": "調査地点の文法の似かよりを、地名のついた枝と中央の色つきの網目で表した図。"
        },
        {
          "title": "アクセント",
          "image": "assets/originals/shiga2015-accent.png",
          "alt": "調査地点のアクセントの似かよりを、地名のついた枝と中央の色つきの網目で表した図。"
        }
      ],
      "originalFiles": [
        {
          "label": "語彙の元画像（PNG）",
          "url": "assets/originals/shiga2015-lexicon.png"
        },
        {
          "label": "文法の元画像（PNG）",
          "url": "assets/originals/shiga2015-grammar.png"
        },
        {
          "label": "アクセントの元画像（PNG）",
          "url": "assets/originals/shiga2015-accent.png"
        }
      ],
      "relatedItems": [
        {
          "id": "maibara-survey-2016",
          "label": "翌年の発表で調査集落を地図で見る"
        }
      ],
      "paper": "shiga-2015-three-networks"
    },
    {
      "id": "maibara-survey-2016",
      "fig": "図1",
      "title": "米原・関ケ原、ことばを聞いた27集落",
      "category": "地図",
      "tint": "#e1e4d4",
      "originalCaption": "分析対象集落の位置関係",
      "image": "assets/originals/maibara-survey-2016.png",
      "summary": "滋賀県米原市から岐阜県関ケ原町へ。中学校区を淡い色で分けた地形図に、調査した集落の名前が並ぶ。",
      "reading": "祖父母と中学生の両世代の回答がそろう27集落が、この研究の分析対象です。色面は米原市の三つと関ケ原町の二つの中学校区を表します。\n\n集落名を手がかりに、谷に沿って並ぶ地点をたどれます。この地図で示した位置と学区が、続く散布図では一つひとつの点と色として現れます。",
      "alt": "米原市・関ケ原町の起伏と道路に中学校区を色分けして重ね、分析対象集落を地名で示した地図。",
      "provenance": "作業フォルダの「地理院地図タイルと調査地点.png」と、当時の予稿原稿に収録された画像がバイト単位で一致します。背景は地理院タイル（標準地図）、中学校区は国土数値情報（平成25年度）を加工しています。",
      "originalFiles": [
        {
          "label": "作業フォルダの地図（PNG）",
          "url": "assets/originals/maibara-survey-2016.png"
        }
      ],
      "relatedItems": [
        {
          "id": "maibara-gain-loss-2016",
          "label": "集落を点として描いた散布図を見る"
        }
      ],
      "ext": "webp",
      "paper": "maibara-survey-2016"
    },
    {
      "id": "maibara-gain-loss-2016",
      "category": "統計図",
      "fig": "ポスター内図（三つの語群）",
      "title": "ことばを得る集落、失う集落",
      "tint": "#e2e5de",
      "originalCaption": "各言語タイプでの集落ごとの獲得率と消失率の関係",
      "summary": "一つの点が一つの集落。同じ27集落でも、どの地域のことばを取り上げるかで点の並び方が変わる。",
      "reading": "横軸はことばの獲得率、縦軸は消失率です。祖父母世代と中学生世代の回答を比べて集落ごとに求めた値で、色は中学校区を表します。\n\n近江・関西系と東京系では、右に行くほど点が上に並ぶ傾向があります。美濃・尾張系では、その並び方がずっと弱くなります。",
      "alt": "語群ごとに集落単位の点を並べた三枚の散布図。近江・関西系、東京系、美濃・尾張系を比較できる。",
      "provenance": "発表ポスターの最終版PowerPointに埋め込まれていた三枚のPNGを個別に採録しました。各図は903×792ピクセルです。",
      "panels": [
        {
          "title": "近江・関西系",
          "image": "assets/originals/maibara-kansai.png",
          "alt": "近江・関西系のことばについて、各集落の獲得率を横軸、消失率を縦軸にとり、中学校区別に色分けした散布図。"
        },
        {
          "title": "東京系",
          "image": "assets/originals/maibara-tokyo.png",
          "alt": "東京系のことばについて、各集落の獲得率を横軸、消失率を縦軸にとり、中学校区別に色分けした散布図。"
        },
        {
          "title": "美濃・尾張系",
          "image": "assets/originals/maibara-mino.png",
          "alt": "美濃・尾張系のことばについて、各集落の獲得率を横軸、消失率を縦軸にとり、中学校区別に色分けした散布図。"
        }
      ],
      "originalFiles": [
        {
          "label": "近江・関西系の原図（PNG）",
          "url": "assets/originals/maibara-kansai.png"
        },
        {
          "label": "東京系の原図（PNG）",
          "url": "assets/originals/maibara-tokyo.png"
        },
        {
          "label": "美濃・尾張系の原図（PNG）",
          "url": "assets/originals/maibara-mino.png"
        }
      ],
      "relatedItems": [
        {
          "id": "maibara-survey-2016",
          "label": "同じ集落の位置を地図で見る"
        }
      ],
      "ext": "webp",
      "paper": "maibara-gain-loss-2016"
    },
    {
      "id": "hbesj-2017-networks",
      "ext": "webp",
      "fig": "P22・結果欄",
      "category": "ネットワーク",
      "tint": "#e1e4dd",
      "title": "三つのことば、三つの網目",
      "summary": "「捨てる」「おそろしい」「きれいだ」。日本各地の語形を一語ずつ比べると、枝の束と中央の網目がそれぞれ違う形を取る。",
      "reading": "国立国語研究所『日本言語地図』をもとに、各地点でどんな語形が使われるかを比較し、地点間の距離をNeighbor-Netで表しました。「捨てる」と「おそろしい」は各1,197地点、「きれいだ」は1,194地点です。\n\n「きれいだ」の中央に見える箱形をたどり、ほかの二枚と比べてみてください。複数の分け方が交差するところは網目として表れます。中心の位置に起源や年代が割り当てられているわけではありません。",
      "alt": "黒い枝が扇のように広がる三つのNeighbor-Net。語が変わると中央の網目も枝の束の向きも変わる。",
      "provenance": "2017年の作業フォルダに残る単体PNGを採録しました。三枚とも発表ポスターに貼られたPNGとバイト単位で一致します。展示ではポスターの表示範囲に合わせて余白を整え、一語ずつ拡大できます。",
      "panels": [
        {
          "title": "「捨てる」",
          "image": "assets/originals/dist_GAJ_Q235_NN_hide-display.png",
          "alt": "「捨てる」の語形をもとに1197の調査地点を比較した黒いNeighbor-Net。地点間の距離から枝と網目が描かれている。"
        },
        {
          "title": "「おそろしい」",
          "image": "assets/originals/dist_GAJ_name2_237_NN_hide-display.png",
          "alt": "「おそろしい」の語形をもとに1197の調査地点を比較した黒いNeighbor-Net。地点間の距離から枝と網目が描かれている。"
        },
        {
          "title": "「きれいだ」",
          "image": "assets/originals/dist_GAJ_Q250_NN_hide-display.png",
          "alt": "「きれいだ」の語形をもとに1194の調査地点を比較した黒いNeighbor-Net。地点間の距離から枝と網目が描かれている。"
        }
      ],
      "originalFiles": [
        {
          "label": "「捨てる」の元画像（PNG）",
          "url": "assets/originals/dist_GAJ_Q235_NN_hide.png"
        },
        {
          "label": "「おそろしい」の元画像（PNG）",
          "url": "assets/originals/dist_GAJ_name2_237_NN_hide.png"
        },
        {
          "label": "「きれいだ」の元画像（PNG）",
          "url": "assets/originals/dist_GAJ_Q250_NN_hide.png"
        }
      ],
      "paper": "hbesj-2017-networks"
    },
    {
      "id": "hbesj-2018-trust",
      "ext": "webp",
      "fig": "ポスター内図（Trust Game）",
      "originalCaption": "Trust Game",
      "category": "統計図",
      "tint": "#e2e6da",
      "title": "声を二つ聴いて、誰に託すか",
      "summary": "東京、関西、垂井、鹿児島。異なるアクセントの声を二つずつ聴き、信頼ゲームの相手として選んだ割合を描く。",
      "reading": "横軸は、提示した二つのアクセントの組み合わせです。青は東京、橙は関西、緑は調査地の垂井、灰は鹿児島を示します。一組の中の二本の棒で、それぞれの声が選ばれた割合を比べられます。\n\nたとえば、緑の棒を「東京×垂井」「関西×垂井」「垂井×鹿児島」の順に追うと、もう一方の声が変わるにつれて垂井の声に対する選好の割合が変わる様子を読めます。",
      "alt": "信頼ゲームの六通りの音声ペアについて、地域ごとに青・橙・緑・灰を使い、選ばれた割合を棒の高さで表している。",
      "image": "assets/originals/trust-game-2018.png",
      "provenance": "2018年の発表用PowerPoint「HBESJ2018.pptx」の「結果・考察」から、Trust GameのPNGを無加工で取り出しました。地域と色の対応は同じポスターに置かれた凡例によります。",
      "originalFiles": [
        {
          "label": "発表ポスター内の元画像（PNG）",
          "url": "assets/originals/trust-game-2018.png"
        }
      ],
      "paper": "hbesj-2018-trust"
    },
    {
      "id": "grammar-2019-networks",
      "fig": "文法項目と資料の比較",
      "category": "ネットワーク",
      "tint": "#e5e2db",
      "title": "枝の先に、文法を置くか、辞書を置くか",
      "summary": "同じ記録から二枚の網を描く。一枚では枝の先に言い回しが並び、もう一枚では『関ヶ原町史』や「室町時代」が並ぶ。",
      "reading": "出発点は、どの資料にどの文法項目が載っているかを整理した表です。一枚目は文法項目どうしを比べた図で、枝の先に「イキナサル」「イカッシャル」などの表現が並びます。\n\n二枚目では視点を入れ替え、どの文法項目を共有するかで資料を比べています。枝の先の「室町時代」や「関ヶ原町史」を探すと、同じ記録でも、比較する側を替えると図の形まで変わることが分かります。",
      "alt": "文法の言い回しを枝先に置いた白黒の網と、辞書・時代を枝先に置き、一部の枝と値を色分けした網。",
      "provenance": "2019年10月30日付の分析記録に添えられた二枚のPNGを、作業フォルダの単体ファイルとバイト単位で照合しました。年表にはこの時点の研究用作図として収録しています。",
      "panels": [
        {
          "title": "枝先が文法項目",
          "image": "assets/originals/grammar-2019-forms.png",
          "alt": "白黒の網から多数の枝が伸び、その先端に文法項目の名と分類記号を記す。"
        },
        {
          "title": "枝先が辞書・時代",
          "image": "assets/originals/grammar-2019-sources.png",
          "alt": "辞書、地域史、時代を枝先に示す網。いくつかの枝と値は赤・青・緑などで強調されている。"
        }
      ],
      "originalFiles": [
        {
          "label": "文法項目の元画像（PNG）",
          "url": "assets/originals/grammar-2019-forms.png"
        },
        {
          "label": "辞書・時代の元画像（PNG）",
          "url": "assets/originals/grammar-2019-sources.png"
        }
      ],
      "ext": "webp",
      "paper": "grammar-2019-networks"
    },
    {
      "id": "kashiwabara-accent-text",
      "ext": "webp",
      "fig": "スライド14",
      "title": "同じ旅の話を、四つのアクセントで",
      "category": "音声図",
      "tint": "#eadedb",
      "originalCaption": "提示音声",
      "summary": "同じ旅の話を仮名で四度書き、アクセントに応じて文字を赤と黒で示した。冒頭の「こんにちは」だけでも、地域によって赤い文字の位置が変わる。",
      "tourNote": "四地域のアクセントで読んだ文章と、それらの声を聞いて相手を選んだ調査の結果をたどります。",
      "reading": "左上が東京、右上が垂井（B）、左下が京阪、右下が鹿児島のアクセントです。いずれの話者も、挨拶に続いて旅行先の川や鳥の鳴き声について同じ内容を話します。\n\n四つの枠で同じ言葉を探してみてください。「こんにちは」では、東京の読みで赤く示す文字と、京阪の読みで赤く示す文字が異なります。実験では二つの音声を一組にして聞いてもらいました。",
      "provenance": "著者保管の発表用PowerPointとPDFのスライド14を照合し、四つの地域名と色分けした原文をまとめて採録しました。資料の表紙に、報告会の開催日と会場が記されています。",
      "alt": "同じ仮名文を四つの枠に配置し、東京・垂井（B）・京阪・鹿児島のアクセントを赤と黒の文字で対照した図。",
      "originalFiles": [
        {
          "label": "スライド14の図版部分（PDF）",
          "url": "assets/originals/kashiwabara-accent-text.pdf"
        }
      ],
      "relatedItems": [
        {
          "id": "kashiwabara-voices-2020",
          "label": "この音声を聞いて選んだ結果を見る"
        }
      ],
      "paper": "kashiwabara-accent-text"
    },
    {
      "id": "kashiwabara-voices-2020",
      "fig": "スライド36",
      "title": "自分に近い声、いっしょに行動する相手の声",
      "originalCaption": "年代別にみると",
      "category": "統計図",
      "tint": "#d9e3e2",
      "summary": "四つのアクセントを二つずつ組み合わせる。自分の話し方に近く聞こえる声と、待ち合わせの相手に選ぶ声を、三つの年代で見比べる。",
      "tourNote": "2018年に柏原地区で行った調査を、2020年の地域向け報告会で振り返ります。",
      "reading": "2018年秋に柏原地区の108人に、同じ文章を東京・関西・垂井・鹿児島のアクセントで読んだ音声を、二種類ずつ提示しました。各図の左から若年・中年・高年です。それぞれの組で、青は東京、橙は関西、緑は垂井、灰は鹿児島の声が選ばれた割合を示します。\n\n一枚目は、自分の話し方に近いと感じる声の選択です。二枚目では、事前に約束できない状況で、同じ時刻に同じ店で会えそうな相手を選びます。同じ年代・同じ二つの声に注目すると、質問が変わったときに選ばれ方がどう動くかを追えます。",
      "alt": "東京、関西、垂井、鹿児島の声が選ばれた割合を、二つの課題と三つの年代に分けた棒グラフ。",
      "provenance": "柏原での調査報告会のPowerPointから、年代別のグラフを三枚ずつ並べた二つのPNGを採録しました。講演資料の表紙に2020年1月25日と会場の記載があります。自分の話し方に近い声を尋ねたグラフは、同年9月20日の共創言語進化若手の会の講演資料（PDF 34枚目）でも同じPNGが使われています。",
      "panels": [
        {
          "title": "自分に近いと感じる声",
          "image": "assets/originals/kashiwabara-voices-nearness.png",
          "alt": "自分に近いと答えた声の割合を、若年・中年・高年の順に示した三つの棒グラフ。"
        },
        {
          "title": "調整ゲームで選ぶ相手の声",
          "image": "assets/originals/kashiwabara-voices-coordination.png",
          "alt": "調整ゲームで選んだ相手の声の割合を、若年・中年・高年の順に示した三つの棒グラフ。"
        }
      ],
      "originalFiles": [
        {
          "label": "自分に近い声（元のPNG）",
          "url": "assets/originals/kashiwabara-voices-nearness.png"
        },
        {
          "label": "調整ゲーム（元のPNG）",
          "url": "assets/originals/kashiwabara-voices-coordination.png"
        }
      ],
      "relatedItems": [
        {
          "id": "kashiwabara-accent-text",
          "label": "聞き比べた文章とアクセントを見る"
        }
      ],
      "ext": "webp",
      "paper": "kashiwabara-accent-text"
    },
    {
      "id": "r-osaka-word-map",
      "image": "assets/originals/addlajb.png",
      "provenance": "2012年の作業フォルダに残る「addlajb.png」を採録しました。発表スライド27に貼られたPNGとファイルの内容が一致します。図の上下を含む、保存時の672×672ピクセルで展示しています。",
      "originalFiles": [
        {
          "label": "元画像 addlajb.png（PNG）",
          "url": "assets/originals/addlajb.png"
        }
      ],
      "paper": "rOsaka",
      "ext": "webp",
      "fig": "スライド27",
      "title": "「ものもらい」の呼び名が描く日本列島",
      "originalCaption": "最初の大分類との重ね合わせ",
      "category": "ネットワーク",
      "tint": "#d8e0e0",
      "summary": "日本列島を形づくる色の点。その上を白い線が斜めに走る。「ものもらい」と「めばちこ」の呼び分けを地図に重ねた一枚。",
      "reading": "黄や青の点は、国立国語研究所『日本言語地図』第112図の調査地点を、語形のグループごとに色分けしたものです。そこに「ものもらい」系と「めばちこ」系を併用する地点のネットワークを重ねています。\n\n点は緯度・経度の位置に置き、線は併用パターンの似かよりで結びました。海を越える長い線を一本追うと、離れた地点の答えを比較できます。線から伝播の向きや時期を決めることはできません。",
      "alt": "黒地に黄・青などの調査地点が日本列島の輪郭を描き、その上で水色や桃色の地点の間を白い線が結ぶ。",
      "relatedItems": [
        {
          "id": "r-osaka-thresholds",
          "label": "線を引く基準を変えた二枚を見る"
        }
      ]
    },
    {
      "id": "r-simdat-tessellation",
      "provenance": "第9回のスライド15に貼られた二枚の図のうち、点に赤い区画と検定の数値を重ねたベクトル図（EMF）を採録しました。閲覧用にはSVGに変換しています。",
      "originalFiles": [
        {
          "label": "スライド内のベクトル原図（EMF）",
          "url": "assets/originals/r-simdat-tessellation.emf"
        }
      ],
      "image": "assets/originals/r-simdat-tessellation.svg",
      "paper": "rQgis9",
      "ext": "webp",
      "fig": "スライド15",
      "title": "点の散らばりを、赤い多角形で読む",
      "originalCaption": "quadrat.test(simdat, tess=B)",
      "category": "統計図",
      "tint": "#e6e2df",
      "summary": "黒い十字の上に赤い境界を引く。同じ点の散らばりが、六つの区画ごとの数として見えてくる。",
      "reading": "Rのspatstatのシミュレーションデータ「simdat」を使った実習です。著者のスライドでは六つの点を無作為に選び、それぞれに最も近い場所をまとめて、六つの多角形を作っています。\n\n黒い十字が分析対象の点です。赤い数字は、各区画に入った点の数、密度が一様なら期待される数、そのずれを標準化したピアソン残差を示します。まず点が混み合う区画を目で選び、数字と照らしてみてください。",
      "alt": "白い長方形に広がる黒い十字を赤い折れ線で六つのボロノイ領域に分け、各領域に三つの赤い数値を置いた図。",
      "relatedItems": [
        {
          "id": "r-gifu-quadrats",
          "label": "岐阜の調査地点を格子で数える"
        }
      ],
      "relatedPublication": {
        "label": "使用した点データ「simdat」の説明（R）",
        "url": "https://search.r-project.org/CRAN/refmans/spatstat.data/html/simdat.html"
      }
    },
    {
      "id": "r-gifu-quadrats",
      "image": "assets/originals/r-gifu-quadrats.png",
      "provenance": "第9回のスライド20に貼られたPNGを取り出しました。展示は保存時の672×672ピクセルで、軸と図の余白を含みます。",
      "originalFiles": [
        {
          "label": "スライド内の元画像（PNG）",
          "url": "assets/originals/r-gifu-quadrats.png"
        }
      ],
      "paper": "rQgis9",
      "ext": "webp",
      "fig": "スライド20",
      "title": "岐阜の125調査地点を、十六の区画で数える",
      "originalCaption": "Chi-squared Test of CSR using Quadrat Counts",
      "category": "統計図",
      "tint": "#e2e6da",
      "summary": "緑色の調査地点に赤い格子を重ね、地点が集まっている区画と空いている区画を比べる。",
      "reading": "ここで数えているのは、岐阜県で方言を調べた125地点です。図を4×4の等しい区画に分けると、地点が一様に配置されていれば各区画の期待値は125÷16で約7.8になります。\n\n赤い数字のうち、観測数と期待数の差を標準化したものが残差です。残差の大きな区画には調査地点が偏っています。この図で読めるのは調査地点の配置で、各地で特定の方言を使う人の数は集計していません。",
      "alt": "緑の点を赤い四行四列の格子で区切り、それぞれに点の数、期待数、残差を赤で添えた図。",
      "relatedItems": [
        {
          "id": "r-simdat-tessellation",
          "label": "同じ方法を不規則な六つの区画で見る"
        }
      ]
    },
    {
      "id": "r-fire-colours",
      "image": "assets/originals/r-fire-colours.png",
      "provenance": "当日配布のExcel教材「R-tips.xls」のspatialシートに「図3」として貼られたPNGをそのまま取り出しました。保存時の672×672ピクセルで、同じシートに作図時のRコードも残っています。",
      "originalFiles": [
        {
          "label": "属性値別の火災地点（spplot）（教材内のPNG）",
          "url": "assets/originals/r-fire-colours.png"
        }
      ],
      "ext": "webp",
      "paper": "rGis15",
      "fig": "教材内図（spplot）",
      "title": "アンカラの火災地点、四つの暖色",
      "category": "地図",
      "tint": "#eae1d7",
      "locationLabel": "spatialシート、2004年データの属性別作図例",
      "summary": "白地に桃・赤・橙・黄の粒が並ぶ。アンカラで記録された火災地点を、座標と色だけで描いた地図。",
      "reading": "一つの点が、2004年の教材データに記録された火災地点です。Rのspplot関数で、データのVALUE列を四つの階級に分けて色を割り当てています。点の並びと、色の混じり方を別々に追ってみてください。\n\n下の凡例は各色に対応する数値範囲です。配布資料にはVALUEの単位や具体的な意味が示されていないため、色だけで火災の規模は判断できません。",
      "alt": "白い長方形に桃・赤・橙・黄の点を置き、下に数値範囲の凡例を添えたアンカラの火災地点図。",
      "relatedItems": [
        {
          "id": "r-fire-years",
          "label": "1998年と2004年を重ねた図を見る"
        }
      ]
    },
    {
      "id": "r-fire-years",
      "image": "assets/originals/r-fire-years.png",
      "provenance": "当日配布のExcel教材「R-tips.xls」のspatialシートに「図13」として貼られたPNGをそのまま取り出しました。保存時の672×672ピクセルで、同じシートに作図時のRコードも残っています。",
      "originalFiles": [
        {
          "label": "1998年と2004年の火災地点（教材内のPNG）",
          "url": "assets/originals/r-fire-years.png"
        }
      ],
      "ext": "webp",
      "paper": "rGis15",
      "fig": "教材内図（Fire2004）",
      "title": "二つの年を重ねたアンカラ",
      "category": "地図",
      "tint": "#eae1d7",
      "locationLabel": "spatialシート、1998年と2004年の描画例",
      "summary": "赤い丸と黒い丸が入り交じる。観測した年を色に割り当てると、二つの点分布を同じ座標で見比べられる。",
      "reading": "当日の作図コードでは、2004年の地点を赤い丸で描き、その上に1998年の地点を黒い丸で追加しています。中空の丸なので、二つの年の点がすぐ近くにあっても輪郭を追えます。\n\n図の上下端に触れる点にも注目してください。表示されている範囲で二年の分布を重ねた図です。色の密集だけから火災の発生率や、その増減を読み取ることはできません。",
      "alt": "座標軸の入った方形の地図に1998年の黒い中空の丸と2004年の赤い中空の丸が分布し、上にFire2004と書かれている。",
      "relatedItems": [
        {
          "id": "r-fire-colours",
          "label": "2004年の地点を属性値で色分けする"
        }
      ],
      "originalCaption": "Fire2004"
    },
    {
      "id": "r12-cluster-maps",
      "provenance": "当時の作業フォルダに残る「コピー ～ PAM5hy.png」と「コピー ～ jacDPClushy.png」を採録しました。二枚とも、第12回の発表用PowerPointに貼られたPNGとファイルの内容が一致します。",
      "panels": [
        {
          "title": "NCDとPAMによる分類",
          "image": "assets/originals/gifu-pam5hy.png",
          "alt": "地点番号を記した岐阜県の地図を、正規化圧縮距離とPAMによる群で塗り分けた図。"
        },
        {
          "title": "Jaccard距離とDPClusによる分類",
          "image": "assets/originals/gifu-jacdpclushy.png",
          "alt": "同じ岐阜県の地図を、語形の有無に基づくJaccard距離とDPClusによる群で塗り分けた図。"
        }
      ],
      "originalFiles": [
        {
          "label": "PAMの元画像（PNG）",
          "url": "assets/originals/gifu-pam5hy.png"
        },
        {
          "label": "DPClusの元画像（PNG）",
          "url": "assets/originals/gifu-jacdpclushy.png"
        }
      ],
      "paper": "rGis12",
      "ext": "webp",
      "fig": "スライド3",
      "title": "二通りに塗り分けた岐阜のことば",
      "originalCaption": "クラスタリング結果の対比",
      "category": "地図",
      "tint": "#e3e5dc",
      "summary": "北部の赤、南東部の水色、中央部の入り組んだ境目。同じ岐阜県の方言を、二つの方法で塗り分けた。",
      "reading": "二枚とも岐阜県の同じ調査地点を表しています。一枚目は正規化圧縮距離（NCD）とPAM、二枚目は語形の有無から求めたJaccard距離とDPClusによる分類です。それぞれの地図の中で、同じ色は同じ群を表します。\n\n県の中央付近で同じ地点番号を探してみてください。二通りの方法でまとまりを保つ地域と、色の境目がずれる地域があります。",
      "alt": "同じ岐阜県の輪郭と調査地点番号を横に並べ、方言分類に応じて赤・緑・青・黄などで塗り分けた二枚組。",
      "relatedItems": [
        {
          "id": "r13-pam-map",
          "label": "分類を地点の円で描いた別の発表を見る"
        },
        {
          "id": "gifu-land-dialect",
          "label": "勉強会にも登場する地形との比較図を見る"
        }
      ]
    },
    {
      "id": "r12-silhouette",
      "provenance": "第12回のスライド17に貼られた二枚のベクトル図（EMF）を個別に採録し、閲覧用にSVGに変換しました。作業フォルダのPDFには表記や配色の異なる版も残っています。ここでは勉強会で発表した版を展示します。",
      "panels": [
        {
          "title": "五群を楕円で囲んだ成分図",
          "image": "assets/originals/gifu-pam-components.svg",
          "alt": "110地点を二つの成分で配置し、PAMで得た五群を色の異なる楕円で囲んでいる。"
        },
        {
          "title": "各地点のシルエット幅",
          "image": "assets/originals/gifu-pam-silhouette.svg",
          "alt": "各地点のシルエット幅を五群に分け、色の異なる帯として積み重ねている。"
        }
      ],
      "originalFiles": [
        {
          "label": "成分図のベクトル原図（EMF）",
          "url": "assets/originals/gifu-pam-components.emf"
        },
        {
          "label": "シルエット図のベクトル原図（EMF）",
          "url": "assets/originals/gifu-pam-silhouette.emf"
        }
      ],
      "paper": "rGis12",
      "ext": "webp",
      "fig": "スライド17",
      "title": "楕円と帯で見る、五つの方言群",
      "originalCaption": "PAMによる分類基数確認の図",
      "category": "統計図",
      "tint": "#e6e0dd",
      "summary": "淡い楕円から、細い帯の束へ。岐阜の110地点を五つに分けた結果を、二通りの図で点検する。",
      "reading": "成分図では、地点間の似かよりを二次元に配置し、五群を色分けした楕円で囲っています。シルエット図では、地点を一段ずつ並べ、帯の長さで各地点のシルエット幅を示しています。\n\nシルエット幅が大きいほど、その地点は近接する別の群より、所属する群になじんでいます。同じ色の帯の長さを見比べると、一つの楕円で囲った地点の間にも違いが見えます。",
      "alt": "左に色の異なる五つの楕円と調査地点、右に同じ色で区分した地点別のシルエット幅が帯状に並ぶ。",
      "relatedItems": [
        {
          "id": "r12-cluster-maps",
          "label": "グループ分けを地図の上で比べる"
        }
      ]
    },
    {
      "id": "r13-pam-map",
      "image": "assets/originals/gifu-pam-sites.svg",
      "provenance": "第13回のスライド24から、色つきの円と地点番号を含むベクトル図（EMF）を採録しました。閲覧用にはSVGに変換しています。作業フォルダにある同じ分類のPNGとは、地点を示す円の表現が異なります。",
      "originalFiles": [
        {
          "label": "スライド内のベクトル原図（EMF）",
          "url": "assets/originals/gifu-pam-sites.emf"
        }
      ],
      "paper": "rGis13",
      "ext": "webp",
      "fig": "スライド24",
      "title": "地図に戻した、110地点の方言群",
      "originalCaption": "PAMによる分類を地理空間上に投影",
      "category": "地図",
      "tint": "#ece6da",
      "summary": "赤・緑・青の地点番号を手がかりに、岐阜の方言のまとまりを北から南へたどる。",
      "reading": "PAMで分類した110地点の結果を、Rのmaptoolsを使って岐阜県の地図に重ねています。色つきの円の中の数字は地点番号です。北部でまとまる赤い地点から県の中央へ目を移すと、異なる色が近くに並びます。\n\n白抜きの番号は外れ値の群、茶色は分析に先立って除いた地点です。ここでは色から分類を、円の位置から地理的な近さを、それぞれ読み取れます。",
      "alt": "岐阜県の細い境界線に、北部の赤、西部の緑、南東部の青を中心とした調査地点の円と番号が重なる地図。",
      "relatedItems": [
        {
          "id": "r12-cluster-maps",
          "label": "二つの分類法で地図を比較する"
        }
      ]
    },
    {
      "id": "r-osaka-thresholds",
      "provenance": "2012年の作業フォルダに残る「lajth0.8.png」と「laj.png」を採録しました。両方とも672×672ピクセルで、発表スライド26に貼られたPNGとファイルの内容が一致します。",
      "panels": [
        {
          "title": "閾値0.8｜同じコード",
          "image": "assets/originals/lajth0.8.png",
          "alt": "黒地の日本地図に、併用パターンのコードが同じ地点を結ぶ線を示す。"
        },
        {
          "title": "閾値0.5｜同じクラスター",
          "image": "assets/originals/laj.png",
          "alt": "同じ地点配置に、基準を緩めて増えたつながりを示す。"
        }
      ],
      "originalFiles": [
        {
          "label": "閾値0.8の元画像（PNG）",
          "url": "assets/originals/lajth0.8.png"
        },
        {
          "label": "閾値0.5の元画像（PNG）",
          "url": "assets/originals/laj.png"
        }
      ],
      "paper": "rOsaka",
      "ext": "webp",
      "fig": "スライド26",
      "title": "「ものもらい」と「めばちこ」、どこに線を引くか",
      "originalCaption": "描画!!",
      "category": "ネットワーク",
      "tint": "#e4dfeb",
      "summary": "水色と桃色の点を、二つの基準で結ぶ。閾値を0.8から0.5に下げると線が増え、遠くの地点にもつながりが現れる。",
      "reading": "各地点で「ものもらい」系と「めばちこ」系の語形がどう併用されるかを符号化し、Rのsnaパッケージでネットワークを描いています。どちらの図でも地点の座標は同じです。\n\n閾値0.8の図で線の少ない地域を選び、閾値0.5の図で同じ場所を見てください。地点の回答を固定したまま、どの組み合わせまで似ているとみなすかを変えたときに現れる線をたどれます。",
      "alt": "同じ地点を閾値0.8と0.5で結んだ黒地のネットワーク原図二枚。緩やかな基準の図では線が増えている。",
      "relatedItems": [
        {
          "id": "r-osaka-word-map",
          "label": "元の語形分類と重ねた列島を見る"
        }
      ]
    },
    {
      "id": "r-village-neighbours",
      "provenance": "小野原彩香「方言と空間的自己回帰モデル」のスライド13から、三枚のベクトル図（EMF）を個別に取り出しました。展示用にはSVGに変換しています。当時のRスクリプト「kisokuukan.R」でも、三通りの近隣の定義を確認できます。",
      "panels": [
        {
          "title": "ドロネー三角網",
          "image": "assets/originals/villages-delaunay.svg",
          "alt": "集落を頂点とする三角形が南北に連なり、18集落が一つの網につながる。"
        },
        {
          "title": "近い四つの集落",
          "image": "assets/originals/villages-four-nearest.svg",
          "alt": "各集落が距離の近い四つの集落と結ばれた図。"
        },
        {
          "title": "6 km以内の集落",
          "image": "assets/originals/villages-six-km.svg",
          "alt": "6 km以内の集落を結ぶと、南北それぞれ九つの集落がまとまる。"
        }
      ],
      "originalFiles": [
        {
          "label": "ドロネー三角網（EMF）",
          "url": "assets/originals/villages-delaunay.emf"
        },
        {
          "label": "近い四つの集落（EMF）",
          "url": "assets/originals/villages-four-nearest.emf"
        },
        {
          "label": "6 km以内の集落（EMF）",
          "url": "assets/originals/villages-six-km.emf"
        }
      ],
      "paper": "rKyotanabe",
      "ext": "webp",
      "fig": "スライド13",
      "title": "同じ十八の集落を、三通りに結ぶ",
      "originalCaption": "data.tri.nbの場合／data.knn.nbの場合／data.dn.nbの場合",
      "category": "ネットワーク",
      "tint": "#e8e1d9",
      "summary": "集落は同じ位置にある。どこを「隣」と決めるかで、つながった網が南北二つに分かれる。",
      "reading": "三枚とも揖斐川上流の同じ18集落を、同じ位置に描いています。ドロネー三角網では三角形の辺を、四近傍の図では各集落から距離の近い四つの集落への線を、6 kmの図ではその距離以内の集落どうしを結んでいます。\n\nドロネー三角網で南北をつなぐ線を選び、6 kmの図で同じ集落を探してみてください。距離に上限を置くと、網は九集落ずつの二群に分かれます。",
      "alt": "同じ18集落を、ドロネー三角網、近い四つの集落、6 km以内の集落という三つの規則で結んだ図。",
      "relatedItems": [
        {
          "id": "thesis-transport",
          "label": "人の往来の記録から引いたネットワークと見比べる"
        }
      ]
    },
    {
      "ext": "webp",
      "id": "accent-five-clades",
      "paper": "ehbea2022",
      "fig": "Fig. 6",
      "title": "五色の枝、691地点の日本列島",
      "category": "系統樹",
      "tint": "#e4e9db",
      "originalCaption": "The maximum Clade Credibility tree (691 points) and five classes of accent patterns",
      "summary": "樹の幅広い水色の枝は、日本列島のどこに広がるだろう。枝と地点を同じ五色で結んだ一枚。",
      "reading": "左の樹では、関係の近い地点を五つの系統群にまとめ、それぞれを三角形で描いています。水色の第4群には691地点のうち401地点が属します。右の地図で小さな水色の点を拾っていくと、この一つの枝が占める地理的な広がりが見えます。\n\n691は既存のアクセント分布を割り当てた格子点の数です。番号の付いた大きな丸は代表10地点を示し、その丸の色はアクセント型A〜Dに対応します。左下の表を横にたどると、一つの系統群にどの型が共存するかを読めます。",
      "alt": "五つの色の三角形に畳んだ系統樹、系統群とアクセント型の対応表、同じ五色の格子点を載せた日本列島の地図。",
      "relatedItems": [
        {
          "id": "accent-tree",
          "label": "2024年の日本語アクセントの系統樹"
        }
      ]
    },
    {
      "ext": "webp",
      "id": "shodoshima-particles",
      "paper": "dissertation",
      "fig": "図4-12",
      "title": "島の輪郭に浮かぶ、予測からのずれ",
      "category": "地図",
      "tint": "#e3e8e0",
      "originalCaption": "集落の位置と残差の絶対値の関係",
      "locationLabel": "第4章、本文69頁",
      "sourcePageUrl": "https://doshisha.repo.nii.ac.jp/record/1147/files/zk656.pdf#page=75",
      "summary": "豊島と小豆島の輪郭に緑の円が浮かぶ。円の大きさで、アクセント変化の予測がよく合う場所と外れる場所を読む。",
      "reading": "島の輪郭を左から右へたどり、円の大きさを比べてください。分析したのは二拍名詞に助詞を付けたときのアクセントです。1998年の資料と2012年の調査から数えた変化と、回帰モデルで予測した変化との差を、絶対値にして円で表しました。\n\n大きな円には、変化を多く見積もった場合も、少なく見積もった場合も含まれます。同じ研究のネットワークと合わせて見ると、地点どうしの似かよりと、地点ごとの予測のずれという二つの問いを行き来できます。",
      "alt": "豊島と小豆島の輪郭だけを示す白い地図に、集落名と大小の緑色の円を重ねた図。",
      "relatedItems": [
        {
          "id": "shodoshima-accent",
          "label": "同じ島々のアクセントを網目で見る"
        }
      ]
    },
    {
      "ext": "webp",
      otherSources: [{...papers.gifuForum, fig: '図12', locationLabel: '57頁', sourcePageUrl: 'https://researchmap.jp/aonohr/published_papers/37161948/attachment_file.pdf#page=7'}],
      "id": "gifu-archetypes",
      "paper": "masters",
      "fig": "図25",
      "title": "関西と関東のあいだに並ぶ、岐阜のことば",
      "category": "ネットワーク",
      "tint": "#e3e5eb",
      "originalCaption": "各調査地点と「典型（Archetype）」データの関係",
      "locationLabel": "第3章、本文29頁",
      "summary": "「関西」と「関東」の黒い四角のあいだに、水色の小さな地点番号が架かる。日本各地の典型語彙と岐阜の調査地点を結ぶネットワーク。",
      "reading": "大きな黒い四角は、文献の記述から組み立てた地域ごとの「典型」語彙です。小さな四角は岐阜県内の調査地点です。「関西」と「関東」の間の水色の四角に注目すると、語彙の似かよりを手がかりに両方と結びつく地点を探せます。\n\n配置は語彙に基づくつながりを見やすくしたものです。地図上の位置や、ことばが伝わった順序を表すものではありません。2010年の「学生・若手地理空間情報フォーラムin関西」論文集の図12と、修士論文の図25には、同じ原図が使われています。",
      "alt": "関西・関東などの地域名を記した大きな黒い四角と、岐阜県の調査地点番号を記した小さな色つきの四角が線で結ばれる。",
      "relatedItems": [
        {
          "id": "gifu-land-dialect",
          "label": "同じ地域の方言を地形と重ねて見る"
        }
      ]
    },
    {
      "ext": "webp",
      "id": "gifu-land-dialect",
      "image": "assets/originals/gifu-land-dialect.png",
      "provenance": "第12回スライド26と第13回スライド8には、挿入元を「GIS.png」とする同一のPNG（1054×645ピクセル）が残っています。白地で照合すると、修士論文の図27から採録した図版とも全画素が一致します。勉強会資料のクレジットは「藤本氏による分析結果（2010）」です。",
      "originalFiles": [
        {
          "label": "勉強会資料に収録されたGIS.png（PNG）",
          "url": "assets/originals/gifu-land-dialect.png"
        }
      ],
      otherSources: [
        {...papers.rGis12, fig: 'スライド26', locationLabel: '「地形勾配と方言クラスタリングの比較」。分析結果のクレジットは「藤本氏による分析結果（2010）」'},
        {...papers.rGis13, fig: 'スライド8'}
      ],
      "paper": "masters",
      "fig": "図27",
      "title": "地形とことば、二枚の岐阜",
      "category": "地図",
      "tint": "#e9e7d4",
      "originalCaption": "岐阜県全域の地形と方言分布との関係性",
      "locationLabel": "第3章、本文30頁。第12回GIS＋R勉強会の同図には「藤本氏による分析結果（2010）」と明記",
      "summary": "同じ輪郭と起伏を並べ、片方には標高、もう片方には方言のまとまりを置く。二枚を往復して眺める地図。",
      "reading": "左の Land Class は調査地点を標高で分類しています。右の Dialect Class は同じ地域の地形に、語彙の類似性をもとにした分類を重ねています。一方で見つけた地点を、もう一方の同じ場所で探してみてください。\n\n右の線が密なところと左の起伏を見比べると、地形と方言がどこで対応し、どこで違うかを考えられます。線そのものは、話者が実際に移動した経路を示すものではありません。",
      "alt": "岐阜県の起伏を緑から赤の濃淡で塗った二枚の地図。左に標高別の地点、右に方言分類に基づく地点と線。",
      "relatedItems": [
        {
          "id": "gifu-network",
          "label": "同じ調査地点を方言のネットワークで見る"
        }
      ]
    },
    {
      "ext": "jpg",
      "id": "vineyard-predictions",
      "paper": "vineyard2023",
      "fig": "ポスター内図（DS1）",
      "title": "千曲川ワインバレー、四通りの予測",
      "category": "地図",
      "tint": "#ece3dd",
      "originalCaption": "ランダムフォレストによる推定結果（DS1部分）",
      "summary": "同じ谷を四回描くと、予測されたブドウ畑が広がったり、細くなったりする。学習条件の違いを同じ縮尺で比べた地図。",
      "reading": "四面のうち、青・赤・紫・橙で塗りつぶした格子が、モデルが「圃場あり」と予測した範囲です。上段は土地利用データを使った予測、下段はそれを除いた予測です。左右では、学習に用いた「圃場なし」の件数を44と88に変えています。\n\n同じ交差点や川の曲がりを四枚で見つけ、色面のふちを比べてみてください。ここで検証しているのは栽培の有無を予測するモデルで、塗られた格子のすべてで実際にブドウが栽培されているという意味ではありません。",
      "alt": "同じ千曲川流域を二行二列に並べ、予測された栽培地を青、赤、紫、橙の格子で描いた地図。",
      "relatedItems": [
        {
          "id": "nagano-relief",
          "label": "長野県全体の起伏を見る"
        }
      ],
      "relatedPublication": {
        "label": "学会のポスターセッション賞受賞記録",
        "url": "https://www.gisa-japan.org/awards/posters.html"
      }
    },
    {
      "ext": "webp",
      "id": "gis-coordinate-errors",
      "paper": "gisa2026",
      "fig": "ポスター第3-2節",
      "title": "AIの誤答は、地図のどこへ向かったか",
      "category": "地図",
      "tint": "#dce5e7",
      "originalCaption": "誤答の分布",
      "summary": "設問に出した都市から、AIが誤って選んだ座標系へ。赤い矢印の先が二つの区域に集まる。",
      "reading": "紺色の四角が設問の対象地点、赤い矢印の行き先がモデルの誤答で選ばれた座標系です。太い矢印ほど誤答件数が多く、ピンクの二つの区域が第VII系と第IX系です。この実験で集計した74件の誤答のうち、41件がこの二つの系に集中しました。\n\nまず本州の矢印の行き先を追い、次に左下の南西諸島の挿図を見てください。石垣市から図の外へ向かう誤答は、地図左上に文章で記されています。",
      "alt": "日本の平面直角座標系の区域を淡い色で塗り、都市から誤答で選ばれた座標系へ赤い矢印を引いた地図。左下に南西諸島の挿図。"
    },
    {
      id: 'gifu-network', paper: 'gifu', fig: '図7', shortTitle: '岐阜の方言ネットワーク', title: '岐阜の方言が織りなすネットワーク', category: 'ネットワーク', tint: '#e5e0d2',
      otherSources: [{...papers.masters, locationLabel: '第3章、本文28頁', fig: '図23'}],
      relatedItems: [{id: 'gifu-mds', label: '修士論文の図30を見る（同じ地域を平面に配置）'}],
      alt: '岐阜県内の調査地点を示す色つきの番号が放射状に並び、中央で網目状につながるNeighbor-Net図。',
      summary: '岐阜県内110地点の方言を比べると、一本の樹には収まりきらない網目が現れる。',
      reading: '外周の番号はそれぞれの調査地点です。各地点の語形資料を正規化圧縮距離で比べ、その類似関係をNeighbor-Netで描いています。枝の先から中央へ目を移すと、多数の線が四角い網目をつくっています。\n\n網目は、データが複数のグループ分けを支持することを表します。どの地点から別の地点へ言葉が移ったか、いつ分かれたかは、この図だけでは決まりません。\n\nこのネットワークは、翌年の修士論文の図23にも収録されています。同じ章の図30では、調査地点の似かよりを平面上の位置で表しています。'
    },
    {
      otherSources: [
        {...papers.gifu, fig: '図9', locationLabel: 'PDF 4頁', sourcePageUrl: 'https://www.gisa-japan.org/content/files/conferences/proceedings/2010cd/papers/5C-1.pdf#page=4'},
        {...papers.gifuForum, fig: '図9', locationLabel: '56頁', sourcePageUrl: 'https://researchmap.jp/aonohr/published_papers/37161948/attachment_file.pdf#page=6'}
      ],
      id: 'gifu-mds', paper: 'masters', ext: 'webp', fig: '図30',
      originalCaption: 'iso MDSによる2次元配置の散布図', locationLabel: '第3章第3節「文化現象を理解する」、本文32頁',
      title: '岐阜の方言、似たことばの地点を並べる', category: '統計図', tint: '#e6e2ec',
      alt: '岐阜県の方言調査地点を表す番号を四つの色に分け、方言の似かよりに応じて二次元平面に並べた散布図。',
      summary: '地点番号の集まりに、いくつのまとまりが見えるだろう。岐阜県の方言資料で試した四つのグループ。',
      reading: '数字は岐阜県の方言調査地点です。検証用データで地点間の似かよりを比べ、似た地点ほど近くに来るように、非計量多次元尺度構成法（MDS）で平面に並べています。上下左右は方角を表しません。\n\n色は、階層クラスタリングで地点を四つに分けたときのグループです。同じ色の番号が集まる部分と、違う色が入り交じる部分を見比べてください。四群という分け方が、図のどこでよく当てはまるかを検討できます。',
      relatedItems: [{id: 'gifu-network', label: '修士論文の図23を見る（2010年の学会発表・図7にも掲載）'}]
    },
    {
      "id": "shodoshima-accent",
      "ext": "webp",
      "paper": "dissertation",
      "fig": "図3-9",
      "originalCaption": "2012年と1998年を合わせた2拍名詞＋助詞のNeighbor Net",
      "title": "小豆島周辺のアクセント、二つの調査時点",
      "category": "ネットワーク",
      "tint": "#e5e7da",
      "summary": "1998年の資料と2012年の調査で、同じ地名はネットワークのどこに現れるか。",
      "reading": "地名に添えた o は中井（1998）の資料、n は2012年の調査を示します。同じ地名を二つの時点で探してみてください。二拍名詞に助詞を付けたときのアクセントが、周辺のどの地点と似ているかを見比べられます。\n\n枝の数値は、データを取り直すように1,000回再標本化したときに同じ分割が現れた割合です。枝の長さは経過年数を表すものではありません。",
      "alt": "小豆島周辺の地点名に調査時点の記号を付け、二拍名詞と助詞のアクセントの類似関係を描いた分割ネットワーク。",
      "locationLabel": "第3章、本文42頁",
      "sourcePageUrl": "https://doshisha.repo.nii.ac.jp/record/1147/files/zk656.pdf#page=48",
      "relatedItems": [
        {
          "id": "accent-tree",
          "label": "日本語アクセントの系統樹（2024年）"
        }
      ]
    },
    {
      id: 'tatara-map', paper: 'tatara', fig: 'Fig. 1', title: 'たたらの跡に、草地を重ねる', category: '地図', tint: '#dce8dc',
      alt: '鳥取県の旧市町村別の草地面積を緑の濃淡、たたら製鉄遺跡562地点を黒い点で示した地図。',
      summary: '鳥取県の製鉄遺跡562地点と、1950年の草地が描く二つの分布。',
      reading: '緑が濃いほど、旧市町村の草地面積が大きくなります。黒い点はたたら製鉄遺跡、破線は流域の境界です。県西部では黒い点がまとまり、濃い緑と重なる場所があります。\n\n製鉄遺跡は中世から明治期にかけての記録で、草地は1950年の農業センサスによる記録です。二つの時期の景観が重なる理由を問うことが、この研究の出発点です。'
    },
    {
      "id": "thesis-transport",
      "ext": "webp",
      "paper": "dissertation",
      "fig": "図6-5",
      "originalCaption": "任意の配置に基づいたネットワーク",
      "title": "峠を越える道と、集落のつながり",
      "category": "ネットワーク",
      "tint": "#e4e6ec",
      "summary": "近世の誠照寺の巡回路をたどり、どの地点がほかの地点を結んでいたかを読む。",
      "reading": "円は巡回路上の地点、線はその間の経路です。線が太いほど地点間の距離と高低差が小さく、円が大きいほどほかの地点間の最短経路がそこを通りやすいことを示します。色は標高です。\n\nこの図ではつながりを読みやすくするため、地点の配置を地図から組み替えています。2011年の学会発表では同じ巡回路を別の配置で示しました。",
      "alt": "誠照寺の巡回路を構成する地点と峠を線で結び、媒介中心性を円の大きさ、標高を色で表したネットワーク。",
      "locationLabel": "第6章、本文101頁",
      "sourcePageUrl": "https://doshisha.repo.nii.ac.jp/record/1147/files/zk656.pdf#page=107",
      "relatedPublication": {
        "label": "2011年の学会発表で描いた巡回路（4頁・図3）",
        "url": "https://www.gisa-japan.org/content/files/conferences/proceedings/2011cd/papers/E-4-1.pdf#page=4"
      }
    },
    {
      id: 'emotion-matrix', ext: 'webp', paper: 'emotion', fig: 'Fig. 2', title: '場所と感情のヒートマップ', category: '統計図', tint: '#ede3df',
      alt: '環境の5区分を縦に、8つの基本感情を横にとり、回答の偏りを赤と青で表したヒートマップ。',
      summary: '五つの環境の記述を読んだとき、どの感情が多く選ばれたのか。',
      reading: '参加者155人の回答を、環境の区分ごとに並べています。各セルの数字は標準化残差です。環境と感情が独立な場合に期待される度数を、回答がどれほど上回ったか、または下回ったかを読みます。\n\n第1段階の「恐れ」は9.0、「悲しみ」は8.3。一つ下の第2段階では「喜び」が6.5です。行は研究で想定した環境の違いを表し、横断的な回答を比較しています。'
    },
    {
      id: 'accent-tree', paper: 'accent', fig: 'Fig. 7', shortTitle: '日本語アクセントの系統樹', title: '日本語アクセントの系統樹', category: '系統樹', tint: '#e5e8dc',
      alt: '京阪式を桃色、N型を緑、東京式を紫で示した、現代方言と歴史資料15体系の系統樹。',
      summary: '現代の方言と古い文献に残るアクセントを、ひとつの樹でたどる。',
      reading: '右端の地名と文献名から、枝を左へたどってみてください。同じ枝に行き着く二つの体系は、モデルの中で祖先を共有します。色は京阪式・N型・東京式という従来の分類です。\n\n現代方言の基準年は1950年。枝の数字は、そのまとまりを支持する事後サンプルの割合です。節を横切る棒は分岐年代の95%信用区間で、分岐の順序と年代をどれだけ絞り込めたかを別々に読めます。'
    },
    {
      "id": "ibigawa-vocabulary",
      "ext": "webp",
      "paper": "dissertation",
      "fig": "図5-2",
      "originalCaption": "系統推定結果",
      "title": "揖斐川上流、ことばが結ぶ集落",
      "category": "ネットワーク",
      "tint": "#e0e6dc",
      "summary": "23地点の基礎語彙から、旧徳山村の8集落がひとまとまりに浮かび上がる。",
      "reading": "地名のまとまりを囲む色の輪を見てください。青い輪で囲まれたのが旧徳山村の8集落です。このまとまりは1,000回のブートストラップ反復の86.1%で現れました。次の図5-3では、同じ集落を地形の上に置き直しています。\n\n2012年の情報処理学会研究報告「揖斐川上流域の語彙に関する系統推定」の図3と、枝の配置や支持率が一致します。ここに展示した博士論文版では、三つのまとまりに対応する枝に色が加わっています。",
      "alt": "揖斐川上流と比較地点の基礎語彙によるネットワーク。青・赤・緑の楕円が地点のまとまりを囲み、対応する枝が色づけされている。",
      "locationLabel": "第5章、本文81頁",
      "sourcePageUrl": "https://doshisha.repo.nii.ac.jp/record/1147/files/zk656.pdf#page=87",
      "relatedItems": [
        {
          "id": "ibigawa-map",
          "label": "図5-3　同じ集落を地図で見る"
        }
      ],
      "relatedPublication": {
        "label": "2012年の研究報告版を見比べる（4頁・図3）",
        "url": "https://ipsj.ixsq.nii.ac.jp/record/82407/files/IPSJ-CH12094004.pdf#page=4"
      }
    },
    {
      id: 'accent-hypotheses', paper: 'accent', fig: 'Fig. 2', title: '金田一と徳川、二つの系統仮説', category: '系統樹', tint: '#dfe6eb',
      alt: '上段に金田一春彦、下段に徳川宗賢が提案した日本語アクセントの継承関係を配した二つの模式図。',
      summary: 'アクセントの歴史をどう描くか。先行研究が提案した二つの樹形。',
      reading: '上段は金田一春彦、下段は徳川宗賢による仮説を、論文著者らが並べた図です。枝先だけでなく枝分かれの途中にも現代方言の名前があるのは、ある体系から別の体系が生じる歴史を想定しているからです。\n\n同じ論文の図7では、アクセントの類の統合から系統樹をベイズ推定しています。二枚を行き来すると、過去の関係についてあらかじめ提案された仮説と、データから推定した樹形とを見比べられます。'
    },
    {
      id: 'accent-atlas', paper: 'accent', fig: 'Fig. 1', title: '名詞のアクセントが描く日本列島', category: '地図', tint: '#eee6d6',
      alt: '1モーラおよび2モーラ名詞のアクセント類の統合状態を、多色の領域として日本列島に描いた分布図。',
      summary: 'どのアクセント類が同じ型になったかを手がかりに、本土方言を色でたどる。',
      reading: '凡例の数字はアクセント類を表します。スラッシュで分けられた数字のまとまりを見ると、その方言でどの類が区別され、どの類が同じ型にまとまったかがわかります。地図上の色と凡例を対応させてみてください。\n\n既刊の方言研究をもとに論文著者らが作図。基図は GADM（2015）および国土交通省（2020）。地域別の資料は原論文の図1キャプションに記載されています。'
    },
    {
      "id": "ibigawa-map",
      "ext": "webp",
      "paper": "dissertation",
      "fig": "図5-3",
      "originalCaption": "系統推定のまとまりを記入した地図",
      "title": "語彙のまとまりを揖斐川の地形に重ねる",
      "category": "地図",
      "tint": "#ece4cf",
      "summary": "ネットワークで近かった集落は、峠を挟んでも近いのか。",
      "reading": "図5-2の語彙のまとまりを、地形図の上に輪で示しています。旧徳山村にあたる輪や、山地の向こうにある集落を、系統ネットワークの同じ地名と見比べてみてください。\n\n地点の位置は地理を、色の輪は語彙の類似を表します。地図の原図内にある出典表記もそのまま収録しています。",
      "alt": "揖斐川上流と周辺の地形図に集落名、峠、語彙にもとづくグループの輪を重ねた地図。",
      "locationLabel": "第5章、本文82頁",
      "sourcePageUrl": "https://doshisha.repo.nii.ac.jp/record/1147/files/zk656.pdf#page=88",
      "relatedItems": [
        {
          "id": "ibigawa-vocabulary",
          "label": "図5-2　この地図に対応する系統ネットワーク"
        }
      ],
      "relatedPublication": {
        "label": "関連論文「揖斐川上流域における語彙の類型と地理的分布」図3（2012年）",
        "url": "https://doshisha.repo.nii.ac.jp/records/23904"
      }
    },
    {
      id: 'conditional-gan', ext: 'webp', paper: 'emotion', fig: 'Fig. 1', title: '環境を条件に、感情を生成する', category: 'モデル図', tint: '#e7e2ed',
      alt: 'ノイズと環境区分を入力し、8次元の特徴を生成して二つの方法で評価する条件付きGANの構成図。',
      summary: '環境を指定し、文化と感情にかかわる特徴量を生成するモデルの設計図。',
      reading: '図を上から下に読むと、128次元のノイズと五つの環境区分の一つが生成器に入り、協力や喜びへの反応など、八つの特徴量に変換されます。\n\n下側で分かれる二つの経路は、環境別の識別器と、調査結果にもとづく評価器です。ヒートマップに描いた回答の集計から一歩進んで、環境ごとのパターンをモデルでどこまで再現できるかを調べます。'
    },
    {
      id: 'ancestral-locations', paper: 'accent', fig: 'Fig. 8', title: '共通祖先はどこにいたか', category: '地図', tint: '#e3e8df',
      alt: '15体系すべて、京阪式、東京式、N型の順に、直近共通祖先の推定位置を並べた四つの地図。',
      summary: '同じ系統解析を空間から読む。共通祖先の推定位置を四枚の地図で比較する。',
      reading: '左上は15体系すべて、右上は京阪式、左下は東京式、右下はN型。9,000本の事後サンプルのうち、直近共通祖先が各地点に置かれた回数を、対数目盛の色で示します。\n\n色の集まる場所と、その周囲への広がりに注目してください。この分布にはアクセント資料に加え、人口や地域間の伝播についてモデルが置いた仮定も反映されています。'
    },
    {
      "id": "thesis-customs",
      "ext": "webp",
      "paper": "dissertation",
      "fig": "図7-4",
      "originalCaption": "徳山村の慣習についての対応分析",
      "title": "言いならわしから見る旧徳山村の八つの集落",
      "category": "統計図",
      "tint": "#e9e0d9",
      "summary": "場所によって違うのは言葉だけだろうか。集落と、そこで伝えられた慣習を一枚に並べる。",
      "reading": "青い三角は旧徳山村の8集落、赤い番号は慣習に関する調査項目です。まず青い三角だけを見ると、どの集落で回答の傾向が似ているかが読めます。原点から離れた集落は、全体の平均とは異なる特徴をもっています。\n\nここで比べているのは慣習の分布です。アクセントについて見つかった集落のまとまりが、別の文化的な特徴にも表れるかを検討するための図です。",
      "alt": "旧徳山村の集落名を青、慣習の項目番号を赤で示した対応分析の二次元布置。",
      "locationLabel": "第7章、本文114頁",
      "sourcePageUrl": "https://doshisha.repo.nii.ac.jp/record/1147/files/zk656.pdf#page=120"
    },
    {
      id: 'topography-tatara', paper: 'tatara', fig: 'Fig. 2', title: '斜面の傾きと、たたらの草地', category: '統計図', tint: '#e1e8e9',
      alt: '横軸に旧市町村内の遺跡数、縦軸に予測草地面積を取り、緩斜面・中間・急斜面の3本の回帰直線を比較。',
      summary: '同じ数の遺跡があっても、地形が違えば予測される草地面積は変わる。',
      reading: '旧市町村ごとの遺跡数を横軸、1950年の予測草地面積を縦軸に置いています。青の実線は平均傾斜が比較的小さい場合、緑と赤はより急な場合のモデル予測です。\n\n青の実線ほど右上がりで、赤の点線はほぼ平らです。遺跡数と草地面積との関係を読むとき、地形によってその関係の強さが変わることがわかります。'
    },
    {
      "id": "thesis-correlation",
      "ext": "webp",
      "paper": "dissertation",
      "fig": "図8-4",
      "originalCaption": "相関係数行列",
      "title": "語彙と地形、暮らしの指標を見渡す",
      "category": "統計図",
      "tint": "#e0e4d6",
      "summary": "揖斐川上流の18集落を、ことば・標高・人口・田畑などの指標で同時に比べる。",
      "reading": "対角線にはそれぞれの指標の分布、左下には二つの指標を組み合わせた散布図、右上には相関係数が並びます。散布図の一つの点が一つの集落です。気になる数値を選び、対角線を挟んだ反対側の点の並びと見比べてください。\n\nMDS1は、集落間の基礎語彙の違いを多次元尺度構成法で要約した第一軸です。旧徳山村を含む流域の集落で、語彙の違いと外言語的な要素がどう結び付くかを探っています。",
      "alt": "語彙を要約したMDS1と、人口・土地利用・標高・ネットワーク指標などの散布図、ヒストグラム、相関係数を並べた正方行列。",
      "locationLabel": "第8章、本文123頁",
      "sourcePageUrl": "https://doshisha.repo.nii.ac.jp/record/1147/files/zk656.pdf#page=129"
    },
    {
      id: 'simulated-features', ext: 'webp', paper: 'emotion', fig: 'Fig. 5', title: '400世代でたどる文化と感情', category: '統計図', tint: '#e3e5db',
      alt: 'モデルで生成した八つの文化・感情特徴量を、シミュレーションの世代に沿って追った折れ線図。',
      summary: 'モデルが生成する八つの特徴量は、学習とともにどんな軌跡を描くのか。',
      reading: '色の異なる折れ線は、明瞭さ、協力、恐れへの反応などの特徴量に対応します。横軸に沿って、早く落ち着く線と変動を続ける線を比べてみてください。\n\n横軸の「世代」はシミュレーション内の反復です。ここに描かれるのは生成モデルの挙動で、実際の社会を400世代にわたって観察した記録とは区別して読めます。'
    },
    {
      "id": "place-proximity",
      "ext": "png",
      "paper": "poster2025",
      "fig": "ポスター内図（図番号なし）",
      "originalCaption": "場所同士の空間的な近接ルールを可視化",
      "title": "場所を結ぶ近接ルール",
      "category": "ネットワーク",
      "tint": "#dfe8e7",
      "summary": "棚田、雪室、卸売市場。調査に用いた場所どうしを、分析で設定した近接ルールで結んだ図。",
      "reading": "色は研究で設定した五つの環境段階です。頂点は場所の種類を、線はモデル上で近いと定めた組み合わせを表します。線をたどると、異なる段階に属する場所にもつながりがあることがわかります。頂点の画面上の位置や点どうしの間隔は、実際の地理座標や距離を示しません。",
      "alt": "五つの環境段階ごとに色分けした場所の名前を、調査で設定した空間的近接関係の線で結んだネットワーク。"
    },
    {
      id: 'nagano-relief', ext: 'png', paper: 'vineyard', fig: 'Fig. 1', title: '山と盆地から見る長野', category: '地図', tint: '#ebe1d3',
      alt: '長野県と周辺の起伏を彩色陰影で示し、長野、松本、諏訪、飯田、軽井沢の気象観測地点を配した地図。',
      summary: 'ワイン用ブドウの栽培適地を調べる舞台を、一枚の地形図から見渡す。',
      reading: '太い線は長野県の境界、白い丸は気象観測地点です。まず長野、松本、諏訪の各地点を見つけ、周囲の山地と盆地の連なりをたどってみてください。\n\nこの図は研究対象地域の地形を紹介するものです。原論文では、傾斜や気温、地質などの条件を組み合わせ、利用者自身が栽培適地を評価できる仕組みへと進みます。'
    }
  ];
  window.MUSEUM = {
    selection: ["accent-five-clades", "shodoshima-particles", "gifu-archetypes", "gifu-land-dialect", "vineyard-predictions", "gis-coordinate-errors"],
    featured: 'accent-tree', companion: 'gifu-network',
    items: catalogue.map(({paper, ext = 'jpg', ...item}) => ({
      ...papers[paper], ...item,
      journal: [papers[paper].journal, item.locationLabel].filter(Boolean).join('、'),
      reading: item.reading.split('\n\n'), image: item.image || 'assets/' + item.id + '.' + ext,
      thumb: 'assets/' + item.id + '-preview.webp'
    }))
  };
})();
