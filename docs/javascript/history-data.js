// ...existing code...
// 舞台写真を載せる公演には、次の1行を足す（載せない公演には書かない）
//   photos: { dir: "../images/03.stage/2026/fuyu/", count: 8, credit: "撮影｜〇〇" },   ※ credit は省略可
// dir には 01.jpg, 02.jpg …（長辺1600pxほど）と、サムネイル 01_s.jpg, 02_s.jpg …（長辺480pxほど）を置く
// ビラが横長・正方形の公演には shape: "landscape" / "square" を足す（縦長は不要）
//   ビラはスクロールに合わせて読み込むので、先に枠の形を決めて表示のガタつきを防ぐ。書き忘れても表示は崩れない
(() => {
  const data = [

        {
      year: "2026年度",
      entries: [
        {
          intro: "劇団ケッペキ2026年度冬公演",
          title: "『<ruby>野獣降臨<rt>のけものきたりて</rt></ruby>』",
          author: "作｜ 野田秀樹　演出｜ カサカイロハ",
          date: "2026年12月11日（金）〜12月13日(日)",
          place: "京都大学吉田寮食堂",
          img: "../images/02.main_flyer/2026/fuyu/front.jpg",
          imgAlt: "過去公演ビラ 2026 冬",
          photos: { dir: "../images/03.stage/_sample/", count: 9 } // 仮写真：公開前に外す
        },
        {
          intro: "時めぐりときめく夏公演",
          title: "『冬物語』(The Winter's Tale)",
          author: "作｜ シェイクスピア　演出｜ 谷山笑",
          date: "2026年9月29日（火）〜10月1日(木)",
          place: "京都大学学生集会所地下２階 舞踏・民舞共用ホール",
          img: "../images/02.main_flyer/2026/natsu/front.jpg",
          imgAlt: "過去公演ビラ 2026 夏"
        },
        {
          intro: "衣装ユニット　フリルが撫でる淡い指先公演",
          title: "『ほころび』",
          author: "作｜ 小林新　演出｜ 丸尾雄大",
          date: "2026年6月12日（金）〜6月14日(日)",
          place: "Social Kitchen 2階",
          img: "../images/02.main_flyer/2026/isyo_frill/front.PNG",
          shape: "landscape",
          imgAlt: "過去公演ビラ 2026 衣装"
        },
        {
          intro: "劇団ケッペキ 2026年度新入生歓迎公演",
          title: "『海まで100年』",
          link: "stages/100yearstothesea.html",
          author: "作｜ 笠木 泉　演出｜ 北畠 葵",
          date: "2026年4月25日（土）〜4月26日(日)",
          place: "THEATRE E9 KYOTO",
          img: "../images/02.main_flyer/2026/sinkan/front.jpeg",
          imgAlt: "過去公演ビラ 2025 卒公",
          photos: { dir: "../images/03.stage/_sample/", count: 3 } // 仮写真：公開前に外す
        }
      ]
    },
    {
      year: "2025年度",
      entries: [
                {
          intro: "劇団ケッペキ 2025年度卒業公演",
          title: "『天使ちゃんたち』",
          author: "作・演出 | 井出美唯奈",
          date: "2026年3月6日（金）〜3月8日(日)",
          place: "THEATRE E9 KYOTO",
          img: "../images/02.main_flyer/2025/sotukou30/front.JPG",
          imgAlt: "過去公演ビラ 2025 卒公"
        },
        {
          intro: "いの一番の春一番!サンサン新人公演",
          title: "『あかるい夜にくらい朝がくる』",
          author: "作｜針を撫でる  演出｜どいよしと",
          date: "2026年2月20日（金）〜2月22日(日)",
          place: "京都市東山青少年活動センター 創造活動室",
          img: "../images/02.main_flyer/2025/sinzin33/front.png",
          imgAlt: "過去公演ビラ 2025 新人"
        },
                {
          intro: "地を駆ける群鳥の越冬公演",
          title: "『船の箱』",
          author: "作｜小林新  演出｜丸尾雄大",
          date: "2025年12月19日（金）〜12月21日(日)",
          place: "京都大学西部講堂",
          img: "../images/02.main_flyer/2025/winter/front.jpg",
          imgAlt: "過去公演ビラ 2025 冬"
        },
                {
          intro: "足を遊ばせる波打ちkiwakiwa公演",
          title: "『赤鬼』",
          author: "作 | 野田秀樹 演出｜板垣大稀 脚色 | 叶う園",
          date: "2025年11月23日（日）〜11月24日(月)",
          place: "京都大学吉田南４号館11講義室",
          img: "../images/02.main_flyer/2025/NF/front.jpeg",
          imgAlt: "過去公演ビラ 2025 NF"
        },
        {
          intro: "まだノリノリのナツナツフリーライド公演",
          title: "『まだ始まらぬ葬儀』",
          author: "作・演出｜テイ",
          date: "2025年9月26日（日）〜9月28日(月)",
          place: "京都大学学生集会所地下２階 舞踏・民舞共用ホール",
          img: "../images/02.main_flyer/2025/summer/front.jpg",
          imgAlt: "過去公演ビラ 2025 夏"
        },
        {
          intro: "2025年度新入生歓迎企画 ピチピチ・パチパチ・プラタナス公演",
          title: "『いつだって今だもん』",
          author: "作｜谷川俊太郎　演出｜齊藤瑤平",
          date: "2025年4月26日（土）〜4月27日(日)",
          place: "THEATRE E9 KYOTO",
          img: "../images/02.main_flyer/2025/sinkan/front.jpg",
          imgAlt: "過去公演ビラ 2025 新歓"
        }
      ]
    },
    {
      year: "2024年度",
      entries: [
        {
          intro: "2024年度卒業公演",
          title: "『狐の森』",
          author: "脚本｜増井怜史朗　演出｜福田りさ",
          date: "2024年3月8日（土）〜3月9日(月)",
          place: "京都大学西部講堂",
          img: "../images/02.main_flyer/2024/graduation/kitsune.jpg",
          imgAlt: "狐の森 ビラ"
        },
        {
          intro: "３２時の朝焼け新人公演",
          title: "『空の上のすいかパイ』",
          author: "脚本・演出｜近藤",
          date: "2024年2月14日（金）〜2月16日(日)",
          place: "京都市東山青少年活動センター 創造活動室",
          img: "../images/02.main_flyer/2024/freshman/suika.jpg",
          imgAlt: "すいかパイ ビラ"
        },
        {
          intro: "晩鐘に歩く村のソネット公演",
          title: "『柿人』",
          author: "作・演出｜髙野皓太",
          date: "2024年12月6日（金）〜12月8日(日)",
          place: "THEATRE E9 KYOTO",
          img: "../images/02.main_flyer/2024/winter/kaki.jpg",
          imgAlt: "柿人 ビラ"
        },
        {
          intro: "噺の砌公演",
          title: "『死神』",
          link: "stages/shinigami/index.html",
          author: "脚色・演出｜濱名涼",
          date: "2024年11月22日（金）〜11月23日(土)",
          place: "京都大学吉田南4号館(4共)11教室",
          img: "../images/02.main_flyer/2024/NF/shinigami.jpg",
          imgAlt: "死神 ビラ"
        },
        {
          intro: "レースの翼公演",
          title: "『でも×2だってでいきたいの!!』",
          author: "脚本｜吉原有美歩　演出｜渡邉結菜",
          date: "2024年11月2日（土）〜11月4日(月・祝)",
          place: "The side",
          img: "../images/02.main_flyer/2024/ishou/demodemo.jpg",
          imgAlt: "でもビラ"
        },
        {
          intro: "気になる夏公演",
          title: "『フェイクスピア』",
          link: "stages/fakespeare/index.html",
          author: "作｜野田秀樹　脚色・演出｜平川学",
          date: "2024年 9月27日(金) ～ 29日(日)",
          place: "京都大学学生集会所地下2階 舞踏・民舞共用ホール",
          img: "../images/02.main_flyer/2024/summer/fake.jfif",
          imgAlt: "フェイクスピア ビラ"
        },
        {
          intro: "京都学生演劇祭2024",
          title: "『近づいている』",
          author: "作・演出｜柳澤祐太",
          date: "2024年 9月9日(月) ～ 14日(土)",
          place: "養正児童公園＜希望の広場＞　野外特設舞台",
          img: "../images/02.main_flyer/2024/engekisai/chika.jpg",
          imgAlt: "近づいている ビラ"
        },
        {
          intro: "2024年度新入生歓迎公演",
          title: "『↗ヤジルシ』",
          author: "作｜太田省吾　演出｜井手美唯奈",
          date: "2024年 4月27日(土) ～ 29日(月)",
          place: "THEATRE E9 KYOTO",
          img: "../images/02.main_flyer/2024/sinkan/yaji.jfif",
          imgAlt: "ヤジルシ ビラ"
        }
      ]
    },
    {
      year: "2023年度",
      entries: [
        {
          intro: "2023年度卒業ユニット公演",
          title: "『Stargazer Radio』",
          author: "脚本: 榮野川文樺　演出: 坂田真依子",
          date: "2024年 3月8日(金) ～ 10日(日)",
          place: "京都大学学生集会所地下2階　舞踏・民舞共用ホール",
          img: "../images/02.main_flyer/2023/graduation/radio.jfif",
          shape: "landscape",
          imgAlt: "Stargazer Radio ビラ"
        },
        {
          intro: "３２時の朝焼け新人公演",
          title: "『水下がり』",
          author: "作: マツリカ(劇団ケッペキ)　演出: 渡邉結奈",
          date: "2024年 2月17日(土), 18日(日)",
          place: "京都市東山青少年活動センター 創造活動室",
          img: "../images/02.main_flyer/2023/freshman/mizu.jfif",
          imgAlt: "水下がり ビラ"
        },
        {
          intro: "凍る夏に時は巡るモラトリアム公演",
          title: "『サマータイムマシン・ブルース』",
          author: "原作: 上田誠　脚色・演出: 猪之奥あろ",
          date: "2023年 12月21日(木) ～ 24日(日)",
          place: "京都大学 文学部控室",
          img: "../images/02.main_flyer/2023/winter/timemachine.png",
          imgAlt: "サマータイムマシン ビラ"
        },
        {
          intro: "NFユニット公演",
          title: "『ちょうちょが飞ぶならば』",
          author: "脚本・演出: 小沼智佳",
          date: "2023年 11月23日(木) ～ 11月25日(土)",
          place: "京都大学吉田南4号館(4共)11教室",
          img: "../images/02.main_flyer/2023/NF/front.png",
          imgAlt: "ちょうちょ ビラ"
        },
        {
          intro: "秋のよとぎ話公演",
          title: "『きみのなかの小宇宙』",
          author: "脚本: 吉原有美歩　演出: 大田陽彦",
          date: "2023年 10月21日(土), 22日(日)",
          place: "大阪市立芸術創造館",
          img: "../images/02.main_flyer/2023/yotogi/front.png",
          imgAlt: "きみのなかの小宇宙 ビラ"
        },
        {
          intro: "眠れぬ瞼を跳ねる羊の晩夏公演",
          title: "『SHOT』",
          author: "作・演出: 増井怜史朗",
          date: "2023年 10月6日(金) ～ 8日(日)",
          place: "京都市東山青少年活動センター 創造活動室",
          img: "../images/02.main_flyer/2023/summer/shot.png",
          imgAlt: "SHOT ビラ"
        },
        {
          intro: "月華のカルペディエム公演",
          title: "『RENT』",
          author: `脚本/作詞/音楽: Jonathan Larson 訳詞: 吉元由美 演出: RISA
`,
          date: "2023年 9月30日(土), 10月1日(日)",
          place: "京都大学学生集会所地下2階 舞踏・民舞共用ホール",
          img: "../images/02.main_flyer/2023/carpediem/rent.jpg",
          imgAlt: "RENT ビラ",
          note: `<div style="margin-top:.5rem; font-size:.85em; text-align: center;">
<h5>RENT</h5>
         <h6>Book, Music and Lyrics by Jonathan Larson. Musical Arrangements: Steve Skinner</h6>
         Music Supervision and Additional Arrangements: Tim Weil<br><br>
         Original Concept / Additional Lyrics: Billy Aronson<br><br>
         RENT was originally produced in New York by New York Theatre Workshop and on Broadway by Jeffrey Seller, Kevin McCollum, Allan S. Gordon and New York Theatre Workshop<br><br>
         RENT Is presented through special arrangement with Music Theatre International (MTI).<br><br>
         All authorized performance materials are also supplied by MTI.<br><br>
         www.mtishows.com<br><br>
         Inaddition,all releases and press kits MUST indicate the production is licensed by Music Theatre International.<br><br></div>`
        },
        {
          intro: "2023年度新入生歓迎公演",
          title: "『THE BEE』",
          author: "原作: 筒井康隆～『毟りあい』(新潮社)より～<br>共同脚本: 野田秀樹＆Colin Teevan<br>演出: 大田陽彦",
          date: "2023年 6月3日(土), 4日(日)",
          place: "THEATRE E9 KYOTO",
          img: "../images/02.main_flyer/2023/sinkan/TheBee.jpg",
          imgAlt: "THE BEE ビラ"
        }
      ]
    }
    ,{
      year: "2022年度",
      entries: [
        {
          intro: "劇団ケッペキ 2022年度卒業公演",
          title: "『左京区吉田マル番地 木造六畳風呂なしアパート となりの「ゆ」』",
          author: "作・演出｜宮坂佳",
          date: "2023年3月10日（金）、11日（土）",
          place: "京都市東部文化会館 創造活動室",
          img: "../images/02.main_flyer/2022/graduate/yu.jpg",
          shape: "landscape",
          imgAlt: "左京区吉田 ビラ"
        },
        {
          intro: "劇団ケッペキ 石の上にも30期新人公演",
          title: "『サカシマ』",
          author: "作｜斜田章大（廃墟文藝部）　演出｜井手美唯奈",
          date: "2023年2月24日（金）、25日（土）",
          place: "京都市東山青少年活動センター 創造活動室",
          img: "../images/02.main_flyer/2022/freshman/absurd.jpg",
          imgAlt: "サカシマ ビラ"
        },
        {
          intro: "劇団ケッペキ 2022年度 来るもの拒まずおかえり公演",
          title: "『無差別』",
          author: "作｜中屋敷法仁　演出｜斎藤寛泰",
          date: "2022年12月24日（土）、25日（日）",
          place: "アトリエS-pace",
          img: "../images/02.main_flyer/2022/Indiscriminate/Indiscriminate.jpg",
          imgAlt: "無差別 ビラ"
        }
      ]
    },
    {
      year: "2020年度",
      entries: [
        {
          intro: "劇団ケッペキ 2020年度新入生歓迎公演",
          title: "『エッグ』",
          author: "作｜野田秀樹　演出・潤色｜遠塚比奈",
          date: "2020年5月14日（木）～17日（日）",
          place: "京都大学西部講堂",
          img: "../images/02.main_flyer/2020/sinkan/egg.jpg",
          imgAlt: "エッグ ビラ",
          note: "※新型コロナウイルスの流行により中止となりました。"
        }
      ]
    },
    {
      year: "2019年度",
      entries: [
        {
          intro: "劇団ケッペキ 2019年度月面を闊歩する新人公演",
          title: "『ブレスレス』",
          author: "作｜坂手洋二　演出｜安永翔耶",
          date: "2020年2月22日（土）、23日（日）",
          place: "京都大学西部講堂",
          img: "../images/02.main_flyer/2019/freshman/buresuresu.jpg",
          imgAlt: "ブレスレス ビラ"
        },
        {
          intro: "劇団ケッペキ 2019年度ピッと凛々しいいちごショートのユニット公演",
          title: "『素知らぬジーンズ』",
          author: "作｜武田晴奈　演出｜牧野七海",
          date: "2020年1月18日（土）～19日（日）",
          place: "人間座スタジオ",
          img: "../images/02.main_flyer/2019/bishoujo/soshiranu.jpg",
          shape: "square",
          imgAlt: "素知らぬジーンズ ビラ"
        },
        {
          intro: "劇団ケッペキ 2019年度真冬のアバンチュール公演",
          title: "『消失』",
          author: "作｜ケラリーノ・サンドロヴィッチ　演出｜遠塚比奈",
          date: "2019年12月21日（土）～22日（日）",
          place: "京都大学西部講堂",
          img: "../images/02.main_flyer/2019/12gatsu/shoshitsu.jpg",
          imgAlt: "消失 ビラ"
        },
        {
          intro: "劇団ケッペキ 2019年度３本足のオクトパス公演",
          title: "『彩雲の心得』／『ミックスアップ!』／『そこにいる悪寒』",
          author: "作・演出｜岩見知歩／鮫島美月／富川幹也",
          date: "2019年12月7日（土）～8日（日）",
          place: "人間座スタジオ",
          img: "../images/02.main_flyer/2019/12gatsu/daityusyou.jpg",
          shape: "square",
          imgAlt: "３本足のオクトパス ビラ"
        },
        {
          intro: "劇団ケッペキ 2019年度汽水に遊ぶサワガニ公演",
          title: "『うまれてないからまだしねない』",
          author: "脚本｜山本卓卓（範宙遊泳）　演出｜中村亮介　協力｜範宙遊泳",
          date: "2019年10月5日（土）～7日（月）",
          place: "京都大学西部講堂",
          img: "../images/02.main_flyer/2019/10gatsu/umaretenai.jpg",
          imgAlt: "うまれてないからまだしねない ビラ"
        },
        {
          intro: "劇団ケッペキ 2019年度裸足の夏公演",
          title: "『更衣室にユーレイいる』",
          author: "作・演出｜松本梨花",
          date: "2019年9月21日（土）～23日（月）",
          place: "京都大学西部講堂",
          img: "../images/02.main_flyer/2019/summer/yureikari.jpg",
          shape: "landscape",
          imgAlt: "更衣室にユーレイいる ビラ"
        },
        {
          intro: "劇団ケッペキ 2019年度新入生歓迎公演",
          title: "『ANOTHER』",
          author: "作｜如月小春　演出｜江尻智森",
          date: "2019年4月19日（金）～23日（火）",
          place: "京都大学西部講堂",
          img: "../images/02.main_flyer/2019/sinkan/another.jpg",
          shape: "landscape",
          imgAlt: "ANOTHER ビラ"
        }
      ]
    }
  ];

  const root = document.getElementById('history-root');
  const yearTpl = document.getElementById('history-year-tpl');
  const entryTpl = document.getElementById('history-entry-tpl');
  if (!root || !yearTpl || !entryTpl) return;

  data.forEach(yearBlock => {
    const yclone = yearTpl.content.cloneNode(true);
    yclone.querySelector('.year-title').textContent = yearBlock.year;
    const entriesEl = yclone.querySelector('.year-entries');

    yearBlock.entries.forEach(e => {
      const eclone = entryTpl.content.cloneNode(true);
      eclone.querySelector('.entry-intro').textContent = e.intro || '';
      eclone.querySelector('.entry-title').innerHTML = e.title || '';
      const authorEl = eclone.querySelector('.entry-author');
      authorEl.innerHTML = e.author || '';
      eclone.querySelector('.entry-date').textContent = e.date || '';
      eclone.querySelector('.entry-place').textContent = e.place || '';

       if (e.note) {
        const infoCard = eclone.querySelector('.info-card') || eclone;
        const noteEl = document.createElement('p');
        noteEl.className = 'entry-note text-muted small';
        noteEl.innerHTML = e.note;
        infoCard.appendChild(noteEl);
      }

      // link がある公演だけ、公演ページへのボタンを表示
      if (e.link) {
        const linkEl = eclone.querySelector('.entry-link');
        linkEl.href = e.link;
        linkEl.hidden = false;
      }

      const img = eclone.querySelector('.entry-img');
      const ratio = { landscape: '297 / 210', square: '1 / 1' }[e.shape];
      if (ratio) img.closest('.ratio').style.aspectRatio = ratio;
      if (e.img) img.src = e.img;
      img.alt = e.imgAlt || e.title || '';

      // photos がある公演だけ、舞台写真の欄を足す
      if (e.photos) {
        const { dir, count, credit } = e.photos;
        const t = document.createElement('div');
        t.innerHTML = e.title || '';
        t.querySelectorAll('rt').forEach(rt => rt.remove()); // ふりがなを除いた題名
        const title = t.textContent;
        const box = document.createElement('div');
        box.className = 'col-12 entry-photos';
        StagePhotos.mount(box, {
          title, credit,
          photos: Array.from({ length: count }, (_, i) => {
            const n = String(i + 1).padStart(2, '0');
            return { src: `${dir}${n}.jpg`, thumb: `${dir}${n}_s.jpg`, alt: `${title} 舞台写真 ${i + 1}` };
          })
        });
        eclone.querySelector('.entry').appendChild(box);
      }
      entriesEl.appendChild(eclone);
    });

    root.appendChild(yclone);
  });
})();
// ...existing code...
