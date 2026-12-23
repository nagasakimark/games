/* ============================================================
   GAMES LIST  -  the only file you need to edit.
   It feeds BOTH sites: the students' games hub AND the ALT projects
   homepage (which reads this file directly). Add a game here once.

   TO ADD A GAME
   1. Put its picture (760 x 400, .webp) in the images folder.
   2. Copy the block below, paste it at the top of the list,
      and change the words after each label.
      Leave one empty line between games.

     name:     Japanese title (shown big)                  REQUIRED
     english:  English title (shown small, and on the ALT page)
     type:     えいご / せかい / タイピング
               (type a new word and a new button appears for it)
     about:    one short line for students (Japanese)
     summary:  one short line for ALTs (English)
     learn:    what students learn (separate several with 、)
     goal:     (i) button: the purpose of the game, in Japanese
     how:      (i) button: how the game teaches it, in Japanese
     goalen:   the same purpose in English
     howen:    the same explanation in English
               (each one stays on ONE line, however long it is.
                With none of these four, the card has no (i) button)
     link:     the game's web address                      REQUIRED
     image:    images/your-file.webp                       REQUIRED
     added:    2026-10-31   (the day you made it: year-month-day)
     updated:  2026-10-31   (the day of its last big update)
     color:    #RRGGBB (optional: normally picked from the picture)
     altlink:  different address for the ALT projects homepage
               (optional, e.g. a ?teacher version with settings)

   NEW and UPDATE badges are automatic. A game is NEW for 14 days
   after its "added" date, then shows UPDATE for 14 days after each
   "updated" date, then the badge disappears by itself. When you
   improve a game, just change its "updated:" date.
   Order is automatic too: newest first, then latest update.
   Pictures should be 760 x 400 (other shapes get trimmed).
   To hide a game, move its block into HIDDEN_TEXT at the bottom of
   this file. To show it again, move it back up here.

   STUDENT HUB ONLY: games in HUB_ONLY_TEXT at the bottom of this file
   show on the students' games hub but NOT on the ALT projects homepage
   (the homepage only reads GAMES_TEXT). Same block format.
   ============================================================ */

/* COPY THIS BLOCK:

name: 
english: 
type: えいご
about: 
summary: 
learn: 
goal: 
how: 
goalen: 
howen: 
link: https://nagasakimark.github.io/
image: images/
added: 2026-11-01
updated: 2026-11-01

*/

window.GAMES_TEXT = `

name: エイゴノーツ
english: Eigonauts
type: えいご
about: ペンギンが 空を とぶ！？ 英語で ものを 出したり 変えたりして、こまっている 人を 助けよう！ 自由に あそんでも いいよ！
summary: Help characters solve puzzles by typing English nouns to create things and adjectives to change them. In sandbox mode, try your own wild combinations.
learn: 英語の ものの 名前、ようすを 表す ことば、問題を とく 力
goal: 英語の名詞（ものの名前）と形容詞（ようすを表す言葉）を、自分で思い出して書けるようにします。答えが一つではない問題を、知っている英語で解く力も育てます。
how: 英語を入力すると、その言葉が本物になって画面に出てきます。big や flying などの形容詞を足すと、大きさや動きが変わります。言葉の意味が結果として目に見えるので、使いながら理解できます。困っている人の助け方はいくつもあり、わからない単語はゲームの中の辞書を日本語で引けます。
goalen: To get students recalling and writing English nouns and adjectives by themselves, and using the English they know to solve open-ended problems.
howen: Typing an English word makes the real thing appear, and adding an adjective such as big or flying changes how it looks or behaves. Students see what a word means from what it does. Each problem has several solutions, and an in-game dictionary lets them look up a word from Japanese.
link: https://nagasakimark.github.io/eigonauts/
image: images/eigonauts.webp
added: 2026-12-18
updated: 2026-12-18

name: スーパー・イングリッシュ・フィッシング
english: Super English Fishing
type: えいご
about: おだいに あう 英語を 書いて、 ふかい 海の 生きものを つろう！
summary: Krillion-style daily game: name a word that fits each of 5 questions. Rarer answers sink the hook deeper and catch a bigger sea animal.
learn: えいたんご、 つづり
goal: 知っている英単語を思い出し、正しいつづりで書く力をつけます。よく使う単語だけでなく、語いの幅を広げることもねらいです。
how: 「動物を一つ」「○文字の食べ物」などのお題が、1日に5問出ます。1問45秒で、合う単語を書きます。めずらしい答えほど深くもぐれて大きな生き物がつれるので、すぐ浮かぶ単語の次を考えたくなります。最後にほかの答えも見られるので、新しい単語にも出会えます。
goalen: To practise recalling English words and spelling them correctly, and to stretch vocabulary beyond the most common words.
howen: Each day has five prompts, such as "Name an animal", with 45 seconds to write a word that fits. Rarer answers sink the hook deeper and catch bigger sea creatures, so students have a reason to think past the first word that comes to mind. Seeing other possible answers afterwards introduces new words.
link: https://nagasakimark.github.io/englishfishing/
altlink: https://nagasakimark.github.io/englishfishing/?teacher
image: images/englishfishing.webp
added: 2026-12-11
updated: 2026-12-11

name: ことばソリティア
english: Word Solitaire
type: えいご
about: ことばカードを なかまに わけて、 ぜんぶ そろえよう！
summary: Solitaire with word cards: sort English words into their categories within a limited number of moves, level by level.
learn: えいたんご、 なかまわけ
goal: 英単語を読んで意味を思い出し、「動物」「飲み物」などの仲間に分ける力をつけます。
how: トランプのソリティアのように、同じ仲間の単語カードを重ねて片づけます。カードを動かすには単語の意味がわからなければならないので、一回のゲームで何度も単語を読むことになります。動かせる回数に限りがあるため、よく考えてからカードを選びます。
goalen: To practise reading English words, recalling their meaning and sorting them into categories such as animals or drinks.
howen: It plays like solitaire, but cards stack when their words belong to the same category. Students can only move a card if they know what the word means, so they read and re-read the words many times in one game. The limited number of moves encourages them to think before they act.
link: https://nagasakimark.github.io/wordsolitaire/
altlink: https://nagasakimark.github.io/wordsolitaire/?teacher
image: images/wordsolitaire.webp
added: 2026-12-11
updated: 2026-12-11

name: わたしの はくぶつかん
english: My Museum
type: せかい
about: はてしない 3Dの はくぶつかんを あるいて、どうぶつ、 げいじゅつ、 れきしなどを 見つけよう！
summary: A 3D museum that grows as you explore: rooms on animals, art, history, science, the world and more, with simple English words on every exhibit.
learn: どうぶつ、 げいじゅつ、 れきし、 世界の ことばと 英語
goal: 動物・芸術・歴史・科学・世界などへの興味を広げながら、関係する英単語にふれます。
how: 3Dの博物館を自由に歩き、気になる展示を写真と短い説明で見ます。見た言葉は「ことばノート」にたまります。館内のお客さんは「What is this?」「Which one is ～?」のようなやさしい英語で質問してきます。答えると星がもらえ、その星で新しい部屋を開けます。
goalen: To build curiosity about animals, art, history, science and the world, while meeting the English words that go with them.
howen: Students walk freely around a 3D museum and open the exhibits that interest them, each with a picture and a short explanation. Every word they look at is saved in a notebook. Museum guests ask simple questions such as "What is this?" and "Which one is…?", and correct answers earn stars that open new rooms.
link: https://nagasakimark.github.io/museum/
image: images/museum.webp
added: 2026-11-27
updated: 2026-11-27

name: フードゲッサー
english: Food Guesser
type: せかい
about: りょうりの しゃしんを 見て、どこの 国の りょうりか あてよう！
summary: FoodGuessr-style: guess which country a dish is from, match dishes to countries, and pick the better-known dish in VS battles. Daily challenge; starts with My Picture Dictionary countries, unlocks the rest.
learn: 世界の 国、りょうりの なまえ
goal: 世界の料理を通して、国の名前と場所、食文化のちがいに親しみます。
how: 料理の写真を見て、どこの国のものかを予想します。まちがえると、正解の国の方角・きょり・材料がヒントとして出るので、地図の知識を使ってもう一度考えられます。国に合う料理を選ぶモードと、二つの料理のどちらが世界で有名かを選ぶモードもあります。はじめは教科書の My Picture Dictionary にのっている国だけが出ます。
goalen: To help students learn country names and locations, and discover how food differs around the world.
howen: Students look at a photo of a dish and guess its country. A wrong guess gives a direction, a distance and ingredient hints, so they can use the map to reason their way to a better guess. Other modes match dishes to a country or ask which of two dishes is better known. It starts with only the countries in the textbook's My Picture Dictionary.
link: https://nagasakimark.github.io/foodguesser/
altlink: https://nagasakimark.github.io/foodguesser/?teacher
image: images/foodguesser.webp
added: 2026-11-24
updated: 2026-11-25

name: せかいたんけん
english: Earth Explorer
type: せかい
about: 3Dの 地球を まわして、 世界の たてものや どうぶつを 見つけよう！
summary: A 3D globe toy: explore landmarks, animals and countries, collect stickers, ride real routes and play geography quizzes.
learn: 世界の 国、たてもの、どうぶつ
goal: 世界の国・建物・動物の場所を知り、日本と比べながら世界への関心を高めます。
how: 3Dの地球儀を自分で回し、見つけた建物や動物をタップして調べます。国のページでは、録音された現地のあいさつや、人々のくらしがわかります。国の形を動かして本当の大きさを比べることもできます。シール集めとクイズがあるので、先生の説明がなくても自分で探検を続けられます。
goalen: To teach where countries, landmarks and animals are found, and to build interest in the world through comparison with Japan.
howen: Students spin a 3D globe and tap the landmarks and animals they find. Country pages include recorded greetings and daily life, and country outlines can be dragged around to compare their true size. Stickers and quizzes keep students exploring by themselves, without needing a teacher to explain.
link: https://nagasakimark.github.io/earthexplorer/
image: images/earthexplorer.webp
added: 2026-11-20
updated: 2026-11-20

name: つながりさがし
english: Connections
type: えいご
about: 16この ことばから 4つの なかまを 見つけよう！
summary: NYT-style Connections - sort 16 words into 4 groups of 4, using My Picture Dictionary categories.
learn: えいたんご、なかまわけ
goal: 英単語の意味を思い出し、言葉どうしの共通点を見つける力をつけます。
how: 16個の英単語を、4個ずつ4つの仲間に分けます。一つの単語の意味だけでなく、ほかの単語との関係も考えるので、意味をより深く確かめられます。仲間は教科書の My Picture Dictionary をもとにしています。先生がグループを選んだり、むずかしさを変えたりできるので、授業の復習にも使えます。
goalen: To practise recalling what words mean and spotting what they have in common.
howen: Students sort 16 English words into four groups of four. They have to think about how words relate to each other as well as what each one means, which makes them process the meaning more deeply. Groups are based on the textbook's My Picture Dictionary, and teachers can choose the groups and difficulty to match a lesson.
link: https://nagasakimark.github.io/connections/
altlink: https://nagasakimark.github.io/connections/?teacher
image: images/connections.webp
added: 2026-11-17
updated: 2026-11-17

name: タマトーク
english: Tama Talk
type: えいご
about: えいごで ペットの おせわを しよう！
summary: Look after a virtual pet that tells you what it needs in English.
learn: えいたんご、 I want ~
goal: 気持ちやしてほしいことを表す英語を読んで理解し、合うものを選べるようにします。
how: ペットが英語で気持ちや願いを伝えます。その意味を考えて、食べ物や遊びなどを選びます。ペットが育つにつれて、「I'm hungry.」から「I want ～.」、「I want to ～.」、「I don't like ～.」へと表現が増えていきます。まちがえるとヒントが使えるので、毎日のお世話の中で同じ表現にくり返しふれられます。
goalen: To help students read and understand English for feelings and wants, and respond to it correctly.
howen: The pet says what it feels or needs in English, and students choose the right food, activity or item. As the pet grows, its language grows too, from "I'm hungry." to "I want…", "I want to…" and "I don't like…". Hints are available after a mistake, and everyday care brings the same expressions back again and again.
link: https://nagasakimark.github.io/tama/
image: images/tama.webp
added: 2026-11-15
updated: 2026-11-15

name: ドゥードゥルタイム
english: Doodle Time
type: えいご
about: えを かいて、ロボットに あてて もらおう！
summary: Draw the word and see if the AI robot can guess it.
learn: えいたんご
goal: 教科書の英単語を読み、その意味を絵と結びつけて覚えます。
how: 画面に英単語だけが出るので、意味を思い出して20秒以内に絵をかきます。AIのロボットが絵を見て当てます。日本語にたよらず、英語から直接イメージする練習になります。当ててもらえなかったときは日本語の意味が出るので、その場で確認できます。単語は Let's Try! と NEW HORIZON Elementary などから選んでいます。
goalen: To help students read textbook words and connect them directly with a picture in their mind.
howen: Only the English word is shown, so students recall its meaning and draw it within 20 seconds while an AI robot tries to guess. This practises going straight from English to an image, without Japanese in between. If the robot doesn't get it, the Japanese meaning appears so students can check. Words come from Let's Try!, NEW HORIZON Elementary and the Picture Dictionary.
link: https://nagasakimark.github.io/doodle/
image: images/doodle.webp
color: #2F8FE8
added: 2026-11-06
updated: 2026-11-06

name: ワードプッシュ
english: Word Push
type: えいご
about: ことばブロックを おして、ぶんを つくろう！
summary: Push word blocks into the right order to make sentences and change the world.
learn: えいごの ぶんの じゅんばん
goal: 英語の語順（主語→動詞→そのほかの言葉）を理解し、文の意味を考えて組み立てる力をつけます。
how: 単語のブロックを押して並べ、文を作ります。「I CAN SWIM」と並べると川をわたれるなど、できた文のとおりに世界が変わります。順番がちがうと文がはたらかないので、語順の大切さを試しながら学べます。新しい表現は章ごとに少しずつ増えます。
goalen: To teach English word order (subject, verb, then the rest) and get students building sentences with the meaning in mind.
howen: Students push word blocks together to make sentences, and the world changes to match. Line up "I CAN SWIM" and you can cross the river. A sentence only works if the words are in the right order, so students learn word order by experimenting. New sentence patterns are added a little at a time, chapter by chapter.
link: https://nagasakimark.github.io/wordpush/
image: images/wordpush.webp
color: #3DAA2F
added: 2026-11-06
updated: 2026-11-06

name: ヒドゥンレターズ
english: Hidden Letters
type: えいご
about: かくれている もじを みつけよう！
summary: Find the hidden letters.
learn: アルファベット
goal: アルファベットの形を見分け、キーボードの文字と結びつけます。月の名前のつづりにも親しみます。
how: 絵の中にかくれた文字を見つけてタップし、同じ文字のキーを押します。「形を見つける」「どの文字か答える」という二つの段階があるので、なんとなくタップするだけでは進めません。月のステージでは、つづりの順番どおりに文字を探します。あせらず、よく見ることが大切なゲームです。
goalen: To help students recognise the letters of the alphabet and match them to the keyboard, and to introduce the spelling of the months.
howen: Students find a letter hidden in a picture, tap it, then press the same letter's key. Finding the shape and naming the letter are separate steps, so random tapping doesn't work. In the month levels, letters must be found in spelling order. Careful looking matters more than speed.
link: https://nagasakimark.github.io/hiddenletters/
image: images/hiddenletters.webp
color: #35A9F0
added: 2026-11-06
updated: 2026-11-06

name: リスンアップ
english: Listen Up
type: えいご
about: よく きいて、こたえよう！
summary: Listen carefully and choose the right answer.
learn: リスニング
goal: 英語の歌を聞き、習った単語を音から聞き取る力をつけます。
how: 学年を選ぶと、歌詞の中の習った単語だけが空らんになります。歌を聞いて、4つから選ぶか、キーボードで入力します。間に合わないときは曲が自動で止まり、何度でも聞き直せるので、自分のペースで取り組めます。小学5年生から中学3年生までの単語に対応しています。
goalen: To train students to pick out words they have learned when they hear them in real English songs.
howen: Students choose their grade, and only words they have already studied are left blank in the lyrics. They listen and fill each gap by choosing from four options or typing. The song pauses if they need more time and can be replayed as often as they like, so they work at their own pace. It covers vocabulary from grade 5 to the third year of junior high.
link: https://nagasakimark.github.io/listenup/
image: images/listenup.webp
color: #F59A0C
added: 2026-11-06
updated: 2026-11-06

name: シェイプランナー
english: Shape runner
type: スピーキング
about: スピーキングを練習をしよう。壁に気をつけて！
summary: Practise speaking as you run, and watch out for the walls.
learn: えいたんご
goal: 英単語を、相手に伝わるようにはっきり声に出して言う力をつけます。
how: せまってくる壁を、英単語をマイクに向かって言うことで通りぬけます。聞こえた言葉が画面に出るので、自分の発音がどう伝わったかがすぐにわかります。むずかしいレベルでは、right が light に聞こえると通れません。英語の文字を消して、日本語だけを見て言う練習もできます。最後に、まちがえた単語を練習できます。
goalen: To build the ability to say English words aloud clearly enough to be understood.
howen: Students get past each oncoming wall by saying a word into the microphone. The game shows what it heard, so they find out straight away how their pronunciation came across. On harder levels, saying "light" for "right" won't open the wall. The English can be hidden so students speak from the Japanese alone, and missed words can be practised at the end.
link: https://nagasakimark.github.io/shaperunner/
image: images/shapes.webp
color: #15AD15
added: 2025-02-24
updated: 2026-10-29

name: タイピングマスター
english: Typing Master
type: タイピング
about: えいごの ことばを タイプしよう！
summary: Type English words across lots of game worlds.
learn: キーボード、えいたんご
goal: 英単語のつづりを覚えながら、キーボードを正しく速く打てるようにします。
how: 一文字ずつ正しく打つとゲームが進むので、つづりに自然と注意が向きます。すし屋、レース、忍者など、ちがう遊び方のゲームで同じ単語をくり返し打てます。教科書とUnitを選べるため、授業で習った単語の復習にそのまま使えます。Let's Try! から中学校の教科書まで対応しています。
goalen: To help students learn the spelling of English words while becoming faster and more accurate on a keyboard.
howen: The games move forward one correct letter at a time, which draws attention to spelling. Different styles of game, such as a sushi restaurant, races and ninjas, let students type the same words many times without it feeling repetitive. Word lists are organised by textbook and unit, from Let's Try! to junior high, so it works as direct review of a lesson.
link: https://nagasakimark.github.io/type/
image: images/type.webp
color: #1F3C8F
added: 2026-10-07
updated: 2026-10-27

name: メガネホップ
english: Megane Hop
type: えいご
about: 音を きいて、いしを ぴょんぴょん！
summary: Listen to the sound, then hop across the stones.
learn: フォニックス
goal: 英語の音と文字のつながり（フォニックス）を身につけます。L と R など、日本語にない音を聞き分ける力も育てます。
how: 音や単語を聞いて、合う文字や単語の石にジャンプします。正しく聞き取れないと川に落ちるので、よく聞く必要があります。一文字の音から始まり、短い単語、sh や ch、長い母音、似ている音へと、順序立てて進みます。まちがえた単語は、あとで復習に出てきます。
goalen: To teach the links between English sounds and letters (phonics), and to train students to hear sounds that Japanese doesn't have, such as L and R.
howen: Students hear a sound or word and jump to the stone with the matching letters. Choosing wrongly means falling in the river, so they listen closely. Levels follow a planned order, from single letters to short words, sh and ch, long vowels and then easily confused sounds. Missed words come back later for review.
link: https://nagasakimark.github.io/hop/
image: images/hop.webp
color: #0E95B3
added: 2026-09-28
updated: 2026-10-31

name: ウィッチズ・スープ
english: Witch's Soup
type: えいご
about: まほうの スープを つくろう！
summary: Make magic soup by choosing the right ingredients.
learn: ざいりょうの えいご
goal: 材料の英語名と国の名前に親しみ、単語の最初の文字を意識できるようにします。
how: AからZの頭文字で材料を探し、4つ選びます。それぞれの材料がどこの国のものかも選ぶと、魔法のスープが完成します。正解を当てるのではなく、自分だけのスープを作る活動なので、英語が苦手な子も参加しやすくなっています。完成したスープは、友だちに紹介する話のたねになります。
goalen: To introduce English names for ingredients and countries, and to draw attention to the first letter of a word.
howen: Students look for ingredients by their first letter, from A to Z, and choose four. They also pick a country for each one, and the result is their own magic soup. There is no right answer to get wrong, so less confident students can join in easily, and the finished soup gives everyone something to tell a friend about.
link: https://nagasakimark.github.io/witchsoup/
image: images/witchsoup.webp
color: #D63D82
added: 2025-10-27
updated: 2025-10-29

name: UKエクスプレス
english: UK Express
type: せかい
about: 電車で イギリスを 旅しよう！
summary: Travel around the UK by train.
learn: イギリスの 町、ぶんか
goal: イギリスの町・歴史・行事・文化を知り、外国への関心を広げます。
how: すごろくのように、電車でイギリスを回って目的地をめざします。止まった駅では、写真と読み物でその町を紹介します。1か月ごとに季節の行事も登場します。いろいろな町を何度も通るうちに、地名と場所が結びつきます。日本語に小さな英語がそえられていて、1台で4人まで遊べます。
goalen: To teach students about the towns, history, events and culture of the UK, and widen their interest in other countries.
howen: It is a railway board game in which players race across the UK to each destination. Every station has photos and a short write-up, and each month brings a seasonal British event. Passing through the same places many times links their names to where they are. Text is in Japanese with small English alongside, and up to four players can share one device.
link: https://nagasakimark.github.io/ukexpress/
image: images/ukexpress.webp
color: #C8102E
added: 2026-10-04
updated: 2026-10-27

name: マップクエスト
english: Map Quest
type: えいご
about: えいごで みちあんない しよう！
summary: Give directions in English to complete missions on a map.
learn: みちあんない
goal: 英語の道案内（Go straight. / Turn right. など）を聞いて理解し、自分で組み立てられるようにします。
how: 町の人に行きたい場所をたずねられたら、英語の指示ブロックを並べて道順を作ります。すると、キャラクターが指示のとおりに歩きます。まちがった指示なら、ちがう場所に着くので、どこを直せばよいかが目で見てわかります。長崎の浜町など、いろいろな町で練習できます。
goalen: To help students understand English directions such as "Go straight" and "Turn right", and put them together themselves.
howen: Someone asks the way, and students arrange English instruction blocks into a route. The character then walks exactly what they wrote. If a direction is wrong, it ends up in the wrong place, so students can see which part to fix. There are several towns to practise in, including Hamanomachi in Nagasaki.
link: https://nagasakimark.github.io/hamanomachi3/
image: images/hamanomachi.webp
color: #2E9A44
added: 2026-09-27
updated: 2026-10-25

name: トマチシェフ
english: Tomachi Chef
type: えいご
about: ちゅうもんの りょうりを つくろう！
summary: Cook the dishes your customers order in English.
learn: たべものの えいご
goal: 食べ物と国の英語名を覚え、材料がどこから来るのかに関心をもてるようにします。
how: 材料を3つ選び、それぞれどこの国のものかを国旗を見ながら選びます。そのあと、ちゃんぽんやピザなどを自分の手で作ります。英語と日本語の名前が、選ぶとき、確かめるとき、完成したときにくり返し出るので、料理を楽しみながら言葉が身につきます。
goalen: To teach the English names of foods and countries, and get students thinking about where ingredients come from.
howen: Students choose three ingredients and use flags to decide which country each one is from, then make a dish such as champon or pizza. The English and Japanese names appear when they choose, when they confirm and on the finished dish, so the words are repeated naturally as they cook.
link: https://nagasakimark.github.io/chef/
image: images/chef.webp
color: #E2531A
added: 2026-09-20
updated: 2026-10-16

name: ジャパンゲッサー
english: Japan Guesser
type: せかい
about: ここは 日本の どこかな？
summary: Where in Japan is this?
learn: 日本の ちり
goal: 日本各地の場所や景色を知り、地図を読む力を育てます。
how: 360度の写真を見回し、建物や自然などの手がかりから場所を考えて、地図にピンを立てます。答え合わせでは正解までのきょりが出るので、予想とのずれが地図の上でわかります。「なぜそこだと思ったのか」を話し合う活動にも向いています。
goalen: To help students get to know places around Japan and practise reading a map.
howen: Students look around a 360-degree photo, work out where it is from clues such as buildings and nature, and place a pin on the map. The result shows how far they were from the real place, so they can see the gap on the map. It also works well for talking about why they chose that spot.
link: https://nagasakimark.github.io/japanguesser/
image: images/japanguesser.webp
color: #2B76D6
added: 2025-08-28
updated: 2025-08-28

name: グローブゲッサー
english: Globe Guesser
type: せかい
about: ここは 世界の どこかな？
summary: Where in the world is this?
learn: 世界の 国
goal: 世界の都市や国の場所を知り、写真から文化や景色のちがいに気づく力を育てます。
how: 360度の写真を見回し、看板・建物・景色などの手がかりから場所を考えて、世界地図にピンを立てます。正解の場所ときょりがすぐに出るので、国の位置関係を少しずつつかめます。「なぜそこだと思ったのか」を話し合う活動にも向いています。
goalen: To help students learn where cities and countries are, and notice cultural and geographical clues.
howen: Students look around a 360-degree photo, use signs, buildings and scenery to work out where it is, and place a pin on the world map. The real location and distance appear straight away, which gradually builds a sense of where countries are. It also works well for talking about why they chose that spot.
link: https://nagasakimark.github.io/globeguesser/
image: images/globeguesser.webp
color: #0C7F8A
added: 2025-08-19
updated: 2025-08-28

name: ミールディール
english: Meal Deal Maker
type: せかい
about: じぶんだけの ミールディールを つくろう！
summary: Learn how the UK meal deal works, then build your own.
learn: イギリスの ぶんか、おかね
goal: イギリスの昼食の習慣「ミールディール」を通して、外国のくらしとお金に親しみます。
how: まず、セットで買うと安くなるしくみを知ります。そのあと、メイン・おかし・飲み物を選び、自分で会計をします。単品とセットの値段を円とポンドの両方で比べられるので、お得さが数字でわかります。商品名も日本語で確かめられます。選んだセットを友だちと見せ合えば、会話にもつながります。
goalen: To introduce everyday life and money in the UK through the "meal deal", a common British lunch.
howen: Students first find out how buying items as a set costs less, then choose a main, a snack and a drink and go through the checkout themselves. Prices are shown in yen and pounds, both separately and as a set, so the saving is clear in numbers. Comparing meal deals with friends is an easy conversation starter.
link: https://nagasakimark.github.io/mealdeal/
image: images/mealdeal.webp
color: #1F55C4
added: 2026-10-29
updated: 2026-10-30

name: カントリーファクツ
english: Country Facts
type: せかい
about: せかいの くにを 日本と くらべよう！
summary: Learn facts about countries and compare them with Japan.
learn: 世界の 国、くらべかた
goal: 日本と外国を比べて、共通点とちがいに気づく力を育てます。
how: 国を選ぶと、大きさ・あいさつ・食べ物・学校・くらしなどを、日本と並べて見られます。身近な日本がいつも比べる基準になるので、数字や事実の意味がわかりやすくなります。国の形を地図の上で動かして、本当の大きさを確かめることもできます。国ごとのチャレンジに答えると、パスポートにスタンプがたまります。
goalen: To help students notice what Japan and other countries share, and how they differ.
howen: Students choose a country and see its size, greetings, food, schools and daily life side by side with Japan. Because the comparison is always with something familiar, the facts and numbers are easier to understand. Country shapes can be moved around the map to check their true size, and answering each country's challenge earns a passport stamp.
link: https://nagasakimark.github.io/countryfacts/
image: images/countryfacts.webp
color: #1675C0
added: 2026-09-17
updated: 2026-10-29

name: ワードル
english: Wordle
type: えいご
about: 教科書の 5もじの たんごを あてよう！
summary: Wordle with 5-letter words from the textbook.
learn: たんごの つづり
goal: 教科書に出てくる5文字の英単語を思い出し、つづりを正確に覚えます。
how: 5文字の単語を予想して入力すると、文字と場所が合っているかが色でわかります。その手がかりから次の単語を考えるので、一文字ずつつづりに注意が向きます。何回かまちがえるとヒントが使え、「きょうの ことば」のあとは何度でも練習できます。
goalen: To help students recall five-letter words from their textbook and learn to spell them accurately.
howen: Students guess a five-letter word, and colours show which letters are correct and in the right place. Working out the next guess from those clues makes them look at spelling letter by letter. Hints become available after several misses, and after the daily word they can practise as many times as they like.
link: https://nagasakimark.github.io/wordle/
image: images/wordle.webp
color: #2F7D3A
added: 2025-03-24
updated: 2026-10-29

name: テスコードル
english: Tescodle
type: せかい
about: スーパーの ねだんを あてよう！
summary: Guess the price of items from a UK supermarket.
learn: イギリスの おかね、すうじ
goal: イギリスの食べ物や商品にふれながら、値段を予想して数の大きさをつかむ力を育てます。
how: 実際にイギリスのスーパーで売られている商品の写真を見て、値段を日本円で予想します。「もっと高い」「もっと安い」と、どのくらい近いかがヒントになるので、だんだん正解にせまれます。日本の値段との差から、くらしや物価のちがいを話し合うきっかけになります。
goalen: To introduce British food and products while practising price estimation and a feel for numbers.
howen: Students see a real product from a UK supermarket and guess its price in yen. "Higher" and "lower" hints, plus how close they are, help them narrow it down. The difference from Japanese prices is a good way into talking about daily life and the cost of living in another country.
link: https://nagasakimark.github.io/tescodle/
image: images/tescodle.webp
color: #D81920
added: 2026-03-11
updated: 2026-10-29

name: ペーロンレース
english: Peiron Race
type: えいご
about: ながさきの ペーロンで ただしい ことばを えらぼう！
summary: Row a Nagasaki peiron boat to victory by choosing the right word.
learn: えいごの ぶんぽう
goal: can / can't、in / on / under、go / went など、小学校で学ぶ基本の文法を正しく選べるようにします。
how: 絵に合う言葉を二つから選ぶと、長崎のペーロン船が進みます。続けて正解するとスピードが上がるので、レースをしながらたくさんの文を読むことになります。まちがえた問題は少しあとでもう一度出て、最後にも一覧で見直せます。文法ごとのモードと、短いルール説明があります。
goalen: To help students choose correctly between basic grammar points from elementary English, such as can / can't, in / on / under and go / went.
howen: Choosing the right word for the picture rows a Nagasaki peiron boat forward, and a run of correct answers gives a boost, so students read a lot of sentences during one race. Missed questions return a little later and are listed at the end for review. Each grammar point has its own mode and a short explanation of the rule.
link: https://nagasakimark.github.io/peiron/
image: images/peiron.webp
color: #D4271F
added: 2026-10-31
updated: 2026-10-31

`;

/* ============================================================
   STUDENT HUB ONLY - these show on the games hub, not on /home.
   ============================================================ */
window.HUB_ONLY_TEXT = `

name: クリスマス ボード
english: Christmas Board
type: えいご
about: クリスマスの ボード！ アドベントカレンダーを あけて、ツリーを かざろう。ゲームも いっぱい！
summary: A Christmas-only cork board: advent calendar unlocks tree decorations, ABC Winterbells, ugly sweater designer, word search and crossword.
learn: クリスマスの ことば、 ABC、 英語の ことば
goal: クリスマスの英単語と、イギリスをはじめとする世界のクリスマス文化に親しみます。
how: アドベントカレンダーを開けて、ツリーのかざりを集めます。単語さがしやクロスワードではつづりに注目し、ABCのジャンプゲームではアルファベットに親しみます。写真・動画・クイズもあり、一つのテーマにいろいろな方法でくり返しふれられます。興味のあるところから自由に始められます。
goalen: To introduce Christmas vocabulary and how Christmas is celebrated in the UK and around the world.
howen: Students open an advent calendar to collect tree decorations. The word search and crossword focus on spelling, and an ABC jumping game practises the alphabet. With photos, videos and a quiz as well, students meet the same theme in many different ways and can start with whatever interests them.
link: https://nagasakimark.github.io/christmasboard/
image: images/christmasboard.webp
added: 2026-12-03
updated: 2026-12-03

`;

/* ============================================================
   HIDDEN - games that are not ready to show yet. They appear on
   NEITHER site. To see how their cards will look, open the hub with
   ?hidden on the end:  https://nagasakimark.github.io/games/?hidden
   TO SHOW A GAME: cut its block from here, paste it at the top of
   GAMES_TEXT, and change "added:" and "updated:" to that day.
   ============================================================ */
window.HIDDEN_TEXT = `

name: たぬきに ご用心！
english: Tanuki Trouble
type: えいご
about: ようかいの お祭りの 門番に なって、 へんそうした たぬきを 見つけよう！
summary: Papers, Please-style: guard the gate of a yokai festival, check each guest's English invitation and catch the tanuki in disguise.
learn: 英語を 正しく 読む、 Can you ~?、 Do you ~?
goal: 英語の短い文を正確に読み、目の前の情報と合っているかを確かめる力をつけます。「Can you ～?」「Do you like ～?」などの質問と答え方も練習します。
how: お祭りの門番になり、お客さんの英語の招待状を読んで、持ち物・カード・質問の答えと比べます。一か所でもちがえば、化けたタヌキかもしれません。絵を見るだけでは見破れないので、英語を細かく読む理由が生まれます。はじめは「red bag」のような短い言葉で、夜が進むと誕生日や時刻の文、自分で質問文を組み立てる場面も出てきます。
goalen: To build careful reading of short English sentences and checking them against other information. It also practises asking and answering questions such as "Can you…?" and "Do you like…?"
howen: As the gatekeeper of a yokai festival, students read each guest's English invitation and compare it with what the guest carries, their ID card and their answers. One mismatch may mean a tanuki in disguise, so there is a real reason to read every word. It starts with phrases like "red bag" and builds up to birthdays, daily times and putting questions together.
link: https://nagasakimark.github.io/tanuki/
image: images/tanuki.webp
added: 2026-12-23
updated: 2026-12-23

name: えいごせんせい シミュレーター
english: Eigo Sensei Simulator
type: えいご
about: きみが 英語の 先生！ テストに 丸を つけて、 しつもんに こたえよう！
summary: Be the English teacher: judge answers, mark tests in red pen and reply to students' questions, from Let's Try 1 to New Horizon 6.
learn: 教科書の 英語、 まちがいを 見つける 力
goal: Let's Try! 1・2 と NEW HORIZON Elementary 5・6 の表現を復習し、正しい英語とまちがいを自分で見分けられるようにします。
how: 英語の先生になって、生徒の答えを聞き、テストに丸をつけ、質問に答えます。まちがいを見つけて正しいカードで直すには、意味・文法・つづりをよく考えなければなりません。「教える側」に立つことで、知っているつもりだったことに気づけます。3年生の内容から始まり、6年生まで教科書のUnitの順に進みます。
goalen: To review the language of Let's Try! 1 and 2 and NEW HORIZON Elementary 5 and 6, and help students tell correct English from mistakes.
howen: Students become the English teacher. They judge answers in class, mark tests and reply to questions. To find a mistake and fix it with the right card, they have to think about meaning, grammar and spelling. Teaching others also shows them what they only half knew. It starts with grade 3 content and follows the textbook units up to grade 6.
link: https://nagasakimark.github.io/sensei/
image: images/sensei.webp
added: 2026-12-23
updated: 2026-12-23

name: ドレス アップ
english: Dress Up
type: えいご
about: 英語を 読んで、 友だちに ぴったりの ふくを えらぼう！
summary: Read what a friend says in English and choose the right outfit for the weather, event or job.
learn: ふく、 色、 天気の 英語
goal: 天気・行事・仕事などについての英語を読み、服や色の英語と結びつけて、相手に合うものを選べるようにします。
how: 友だちが「It's rainy!」「My feet are wet!」のように、困っていることを英語で話します。それを読み、必要なら英語で質問して手がかりを集め、服を選びます。選んだ服で場面に送り出すと、合っているかどうかを友だちが英語で教えてくれます。合わなければ、読み直してなおせます。最後に写真の文を完成させて、大事な言葉をふり返ります。
goalen: To help students read English about weather, events and jobs, connect it with words for clothes and colours, and choose what suits the situation.
howen: A friend explains a problem in English, such as "It's rainy!" and "My feet are wet!" Students read it, ask questions for more clues and choose an outfit. The friend then goes into the scene and says in English whether it works, so students can re-read and fix it. Completing the sentence on a photo at the end reviews the key word.
link: https://nagasakimark.github.io/dressup/
image: images/dressup.webp
added: 2026-12-23
updated: 2026-12-23

`;
