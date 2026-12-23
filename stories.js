// Moonlit Stacks · Built-in Readable Library (30 Originals across 8 Genres)
// Original 18 titles (indices 0..17) preserve their exact order for saved progress compatibility.
// Indices 18..29 add rich multi-chapter Chinese-webnovel originals across all 8 genre floors.
// Format of each entry: [title, motifEmoji, page1, page2, ...]
// Companion metadata in `bookMeta[i]` provides world theme, genre floor, chapter titles, tagline & spine palette.

const books = [
['Ghost Papa','🏮',
`All thirty-seven ghosts of Willow Lane were hiding under one bed. The little boy on top of it had just asked for a bedtime story.

“Someone go up,” whispered the headless schoolmaster.

“You go. You know stories.”

“I can’t find my glasses.”

A small hand came down over the edge of the quilt. In its palm lay a pair of round spectacles.

“Here, Grandpa.”

The schoolmaster took them. After a moment he whispered, rather thickly, “I think I shall stay.”`,
`By midnight the boy had acquired six grandfathers, a paper bride for an aunt and a river spirit who insisted on washing his socks.

Only the Lord of Willow Lane stood apart. On his belt hung the little brass bell that sent lost travelers home.

“Where do you live, Xiao Yu?”

“The blue house. Before they pulled it down.”

“And your family?”

The child pointed beneath the bed.

The lord sat down very slowly. He had guarded this lane for nine hundred winters. He remembered every house that had ever stood on it.`,
`In the morning the lord rang his bell.

Brick by brick, a blue house rose out of the mist. It had a kitchen full of steam and a pencil mark on the doorframe exactly as tall as Xiao Yu.

“Every birthday,” the lord promised, “we’ll add another mark.”

“Will you be here for all of them, Papa?”

The bell slipped from his hand. Thirty-seven ghosts held their breath.

“Yes,” he said, kneeling to put the slippers on the right feet. “Even when I have to fetch a ladder.”`],

['His Tiny Highness','🌸',
`The emperor was halfway through a speech about the importance of silence when a tiny voice said, Very fine eyebrows. Like two angry caterpillars.

He looked down the steps. Every minister had his forehead pressed to the floor.

The only person looking directly at him was his seven-month-old son.

Oh good, thought the baby. They move.`,
`That evening Emperor Shen conducted an experiment. He placed a jade seal, a wooden duck and a steamed bun before his son.

Choose the seal, he thought. Show your father a little ambition.

The baby crawled straight past all three and climbed painfully up his father’s sleeve.

He’s been rubbing his wrist all day. If I hold it very still, perhaps it will stop hurting.

A damp little cheek settled against the imperial pulse.`,
`“Cancel the evening audience,” Shen told his attendant.

“Your Majesty, what reason shall I give?”

“My physician has ordered complete rest.”

The physician hiccupped.

For the first time in years, Shen spent an entire evening outdoors. He lay beneath the peach trees with his son asleep on his chest and listened to the most extraordinary dream about a duck that ruled the empire.

It was, he had to admit, doing an excellent job.`],

['Snow Cub','❄️',
`The first thing the tiger taught Lin was how to roar.

The second was how to apologize to the neighbors.

“I’m sorry about the avalanche,” Lin told the field mice. “I didn’t know Papa was going to roar with me.”

Behind him, a tiger the size of a cottage bowed until his whiskers brushed the snow.`,
`That spring a human teacher came up the mountain. Lin wanted desperately to learn to write. He also knew the village school had a very small door.

“Parents may wait outside,” the teacher said.

“What if it rains?”

“He has fur.”

“What if he gets lonely?”

The teacher looked out at the tiger, who was trying to make himself smaller behind a single bamboo stalk. “I see your point.”`,
`On Monday the children found their desks beneath the oldest cedar, arranged around a great striped cushion with a tail.

Lin spent all morning drawing two careful characters. At lunch he laid the paper across his father’s nose.

“Bàba,” he read aloud. “That’s you.”

The tiger shut his eyes very tightly.

Down in the valley, the field mice took one look at the sunny sky, heard a great happy rumble, and put up their umbrellas.`],

['Eight Arms','🪐',
`At the interstellar adoption fair, Marshal Latix had been given eight little paper cups of tea. Every time he got nervous, another arm joined the queue.

He was considering a ninth when someone tugged at his uniform.

“Do all of them work?” asked a boy with a crooked name tag.

“Yes,” said Latix.

“Even for hugs?”

The marshal set down all eight cups.`,
`Arav had a list. He needed one arm for holding hands, one for carrying his suitcase, two for swinging him over puddles and one for keeping the blanket tucked in at night.

“That leaves three,” said Latix.

“One for your work,” Arav allowed. “And two for when you’re sad.”

“Why would I be sad?”

“I saw you sitting here yesterday, too.”

For a little while the marshal was very interested in straightening Arav’s name tag.`,
`Six months later the fleet received an urgent transmission from its commander.

“Could someone please open the door?”

The lieutenant hurried down the corridor. “Sir, is there a problem with your arms?”

Through the glass he saw a sleeping boy wrapped in eight careful loops, a tiny fist clutching the marshal’s collar.

“No,” whispered Latix, as the door slid open. “They’re all working perfectly.”`],

['A Hundred Uncles','🍊',
`The first morning at his new school, Bao was asked to write down the name of someone who could collect him.

“Just one?” he said.

“One will do.”

Bao thought of the night guards who had found him sleeping in a melon crate. In the twelve years since, the men of the East Gate had shared everything from his midnight feedings to the cost of his first spectacles.

He wrote, in his very best hand, The Third Regiment.`,
`At four, a single guard appeared. He held one small orange.

“Where are the others?” Bao asked.

“Your teacher said one. We drew lots.”

Beyond the school wall someone sneezed. Ninety-nine voices whispered, “Quiet!”

Bao sighed, took the orange and politely asked his teacher for a hundred copies of the invitation to Sports Day.`],

['Room Zero','🕯️',
`The hotel had thirteen floors and no room numbered zero. So when the desk phone flashed 000 at midnight, Wen let it ring.

On the sixth ring he remembered what his mother used to say about frightened children. They always counted how long it took someone to come.

“Front desk,” he answered.

A thin voice whispered, “There’s a man under my bed.”`,
`Wen got on his knees. There, under the reception desk, was a small brass door.

On the other side, a boy sat up in a narrow bed. Beneath it lay an elderly man in a faded porter’s coat, holding the floorboards together with both hands.

“Flood took the foundations in ’62,” the porter gasped. “Would you mind taking him now?”

Wen carried the boy through the door. Behind them came the long sigh of a man finally putting down a very heavy thing.`],

['The Bone Bell','🔔',
`A bell hung from every door in the village. At dusk the living rang theirs once, the dead twice. Then everyone went to supper.

When little Qi returned after seven winters missing, he rang three times.

His father opened the door with the cleaver still in his hand. “Who taught you that knock?”`,
`“You did. Once for me and twice for Mama.”

The cleaver struck the step. In the snow behind his son, a familiar pair of embroidered shoes slowly appeared.

“She walked me all the way,” Qi said. “Can she come in too?”

His father opened the door as wide as it would go. That night, for the first time in seven years, somebody complained that he put too much ginger in the soup.`],

['The Fifth Prince','🏮',
`On the day the city ran out of rice, the fifth prince arrived at court carrying an abacus and a pillow.

“You slept through the council,” his eldest brother accused.

“I was at the docks until dawn.”

“Gambling?”

“Buying the river.”`,
`He unfolded a contract. For three summers he had rented every empty return journey on the salt boats. Today a hundred boats were coming upstream, their holds full of grain.

The emperor read the sum twice. “That is less than the cost of my birthday banquet.”

“Yes, Father. About the banquet…”

The emperor looked at his grinning sons. “I suppose we are having porridge.”

“With pickles,” said the prince, already arranging his pillow.`],

['Ink and Silk','🪷',
`The palace examiner knew someone was cheating. Every spring an essay arrived in exquisite prose and the handwriting of a chicken.

He followed the ink stains to a dyer’s yard, where a boy was writing with a brush tied to his wrist. His hands had been injured years ago.

“Who speaks the answers for you?” the examiner demanded.`,
`“Mostly the geese,” the boy said. “But I leave out their politics.”

The examiner laughed despite himself. He borrowed the brush, bound it to his own wrist and managed one dreadful character.

Next spring the palace employed a scribe to take dictation. The boy placed first. His inaugural essay was a devastating account of the grain tax, dedicated to the geese.`],

['Exit 100','🌀',
`After ninety-nine worlds, Jun had enough points to go home. He pressed the gold button.

PLEASE CHOOSE A HOME.

The screen offered a thatched cottage, a starship, a noodle stall and ninety-six more addresses. At every one a different father had raised him. Jun had thought they disappeared when the missions ended.`,
`He spent his entire reward on a group call.

For three seconds nobody spoke. Then a general burst into tears, a baker fainted and a very old dragon shouted, “I told you he was alive!”

Jun wiped his face. “Does anyone know how to build a door between worlds?”

Ninety-nine hands went up. One held a rolling pin.`],

['Second Spring','🌱',
`Every time Wei entered a new life, the system gave him one terrible job. Betray a friend. Ruin a wedding. Steal a crown.

This time the message said, Keep the basil alive.

He was six. The basil was a sad green thread in a broken teacup. An old man in the next apartment showed him how to water it with a spoon.`,
`The basil survived. So did the old man, because Wei knocked every morning and noticed the day he didn’t answer.

Years later, when they opened a restaurant together, Wei found the original mission in his pocket. There was a second line, printed on the back.

For once, stay long enough to see what grows.`],

['Parcel for Tomorrow','📮',
`In every universe, the postman found Tao on his eighth birthday. He brought a knitted red mitten, always for the left hand.

By the seventh life Tao had a question ready. “Who keeps sending these?”

The postman held out his route book. The sender had moved six times. Each old address was one of Tao’s former homes.`,
`“He’s always one world behind,” the postman said.

Tao sat on the doorstep and waited. Winter ended. A plum tree flowered. Then a panting man in a patched coat came around the corner, clutching seven right mittens.

“Papa,” Tao called. “Over here!”

The postman quietly crossed two names off his list of lost parcels.`],

['The Last Umbrella','🌸',
`Every rainy evening a young man stopped at Jian’s umbrella shop to ask if the blue one was for sale.

Every evening Jian told him it was reserved. Then he lent the stranger his own and walked him to the tram.

On the thirty-first evening it was perfectly dry. The young man came anyway.`,
`“I’m leaving for Hangzhou tomorrow,” he said. “I’d like to know who got the umbrella.”

Jian turned over the label. It read, For the handsome man who comes in when it rains.

“You might have said.”

“I liked walking you home.”

The young man held out his hand. “My train leaves at nine. How do you feel about walking me to Hangzhou?”`],

['Tea for Two','🍵',
`The new magistrate had a secret. He could hear the thoughts of anyone who poured him tea.

His first guest, Captain Luo, filled the cup to the brim.

What a beautiful man, the captain thought. What a pity I’m about to arrest him.

The magistrate choked.`,
`“That seal is a forgery,” Luo explained.

“Good. I’ve been trying to prove it for a month.”

They spent the night sorting evidence. At sunrise the magistrate poured the tea himself.

“Your turn to hear a secret,” he said aloud. “I’m free for dinner.”

Luo’s ears went scarlet. This time, neither of them needed magic.`],

['Borrowed Stars','⭐',
`Two men worked opposite shifts in the observatory. Ming mapped the stars. Ren repaired the telescope. They courted each other for a year in the margins of the maintenance log.

Loose screw near the eyepiece.

Tightened. Did you eat?

Yes. I left you half a pear.`,
`One evening Ming arrived early to find Ren on the roof, spreading a blanket.

“Fault in the dome?” Ming asked.

“Annual leave,” said Ren. “For both of us.”

The next morning the director found a single entry in the log, in two different hands.

Excellent visibility. Finally saw each other.`],

['Dragon Daycare','🐉',
`The dragon hatchling refused to breathe fire. His brothers lit candles at three days old. He was nearly five and could only make a small warm breeze.

His keeper, a human boy named Bo, tucked him into his coat and carried him down to the orchard to think.`,
`The frost had come early. A thousand pear blossoms hung stiff and silver.

“Could you try?” Bo asked.

All night a small warm breeze moved through the branches. By dawn the petals were soft again.

That autumn the village sent a cart of pears to the nursery. On the biggest one somebody had carved, For our gentlest dragon.`],

['River of Names','🐟',
`Each child in the forest received a name from the river. But when a human baby drifted into the reeds, the river stayed silent.

The foxes called him Kit. The owls called him Feather. The bear called him Small, even after he grew taller than the trees.`,
`At eighteen he waded into the water to ask why he alone had been forgotten.

“I called you once,” said the river. “Before I sent you here.”

“What did you call me?”

From the bank came a fox’s bark, an owl’s cry and the delighted bellow of a bear.

“Loved,” said the river. “You seem to have heard me.”`],

['The Moss King','🍄',
`The smallest kingdom in the world grew on a stone in Fen’s garden. Its king rode a beetle, its army carried pine needles, and its laws forbade the wearing of wet socks.

One morning the king arrived on Fen’s windowsill to declare war on his watering can.`,
`“It washed away our bridge,” he said.

Fen spent all afternoon building a new bridge from a hairpin. He punched smaller holes in the can and stitched twelve pairs of socks from a scrap of flannel.

At sunset the king returned with a medal the size of a sesame seed.

Fen wore it to school every day, in a locket beside his heart.`],

// ==================== NEW MULTI-CHAPTER ORIGINALS (18..29) ====================

// 18 · F7 Xianxia · Shelf 1 (Sword Sects)
['The Lazy Sword Saint','⚔️',
`Chapter 1 · Hotpot on an Immortal Blade

Shen Qinghe transmigrated into the Cloud Peak Sect with one modest dream: retire immediately.

In his previous life he had worked ninety-hour weeks as a software engineer. Now he stood beneath floating jade mountains where the air tasted of sweet mountain dew and peach blossoms drifted through endless clouds.

“Junior Brother,” warned Senior Brother Gu, pointing at a shimmering silver flying sword hovering over a charcoal brazier. “Why is the Nine-Heavens Frost Blade slicing lotus roots?”

“Because the kitchen knife is dull,” Qinghe replied peacefully, dipping a slice of mushroom into bubbling spicy broth. “Want some? I made sesame sauce.”

Across the courtyard, three sect elders gasped so loudly that a passing spirit crane nearly dropped out of the sky.

“He tamed an ancient sword spirit solely with the Dao of Leisure!” whispered Elder Mo, trembling. “Not a flicker of killing intent! Truly, a once-in-a-millennium sage!”`,

`Chapter 2 · The Midnight Sword Trial

By the third month, Qinghe’s peaceful afternoon naps had become mandatory lectures.

Whenever he lay in his hammock beneath the blooming peach tree staring blankly at drifting clouds, forty outer-sect disciples sat cross-legged in the grass below him taking furious notes on jade slips.

“Senior Brother closed his left eye first!” one murmured. “That corresponds to the Yin meridian!”

“No, look! A blossom landed on his nose and he did not swat it away! He has achieved unity with heaven and earth!”

Actually, Qinghe was wondering whether the dining hall had braised pork ribs tonight.

Then the bronze warning bell rang nine times across Cloud Peak. A rival sect’s proudest genius had arrived at the mountain gate demanding a sword duel with Cloud Peak’s rumored hermit master.

Qinghe sighed, tucked his blanket under one arm, and walked toward the mist-wreathed stone bridge.`,

`Chapter 3 · One Lazy Flick of the Sleeve

The challenger, Prince Ye of the Scarlet Flame Pavilion, hovered ten feet in the air wrapped in roaring golden sword-qi. Thunder rumbled behind his scarlet cape.

“Draw your blade, hidden master!” Prince Ye shouted. “Let us see whether Cloud Peak’s swordsmanship deserves its legend!”

Qinghe blinked sleepily. The wind from Prince Ye’s cape was blowing ash straight toward his cooling teacup on the balustrade.

“Mind the tea,” Qinghe muttered, and lazily tossed a single falling peach petal outward with two fingers.

Wait — why had his lazy dantian poured three hundred years of accidentally accumulated spiritual Qi into that petal?!

A crescent wave of luminous azure sword-light swept through the mountain mist like a moonlit river. It did not scratch Prince Ye’s robe. Instead, it neatly extinguished the roaring sparks, caught the falling teapot lid mid-air, and set it back onto the porcelain spout with a gentle clink.

Silence fell across seven peaks.`,

`Chapter 4 · Lightning Tribulation at Teatime

Prince Ye stared at the intact teapot. Then he dropped slowly to one knee, clasping his fists so respectfully his crimson tassels shook.

“This junior was blind to Mount Tai,” he declared solemnly. “You subdued my flame without spilling a single drop of oolong. Please—accept me as your kitchen attendant!”

“I don’t need an attendant,” Qinghe protested. “Wait—can you chop ginger evenly?”

“My blade splits hair at forty paces!”

Before Qinghe could answer, violet clouds swirled overhead and golden lightning crackled across the sky. His passive meridian circulation had quietly broken through to Nascent Soul while he was worried about ginger.

Qinghe opened an oiled-paper umbrella, picked up his teacup, and sighed at the thunderclouds. “Could the Heavens wait ten minutes? The broth is just coming to a boil.”

Astonishingly, the lightning paused, dropped one polite spark that lit his stove cleanly, and drifted away in a shower of warm spring rain.`,

`Chapter 5 · Dao of the Warm Hearth

That winter, Cloud Peak Sect became the strangest immortal mountain in the Nine Realms.

Other sects meditated in freezing caves and fought over bitter spirit elixirs. On Cloud Peak, the proudest sword cultivators queued politely outside a cozy timber pavilion draped with glowing lanterns, carrying cabbages, bamboo shoots, and fresh mountain spring water.

Prince Ye sliced tofu into gossamer clouds with his legendary flame sword. Senior Brother Gu brewed jasmine tea using melted snow from the summit. And beneath the old peach tree, the Nine-Heavens Frost Blade happily floated in circles to keep the soup warm.

Qinghe leaned back against a cushion, watching snow drift softly past the glowing lanterns while laughter echoed through the courtyard.

“Maybe,” he thought, raising a steaming cup to the bright crescent moon, “cultivation isn’t about leaving the mortal world behind at all.”`],

// 19 · F7 Xianxia · Shelf 2 (Alchemy & Spirit Pets)
['The Pill Furnace That Hatched','🔥',
`Chapter 1 · A Very Noisy Elixir

A-Ning was widely considered the worst alchemist in Bamboo Valley.

Her healing pills tasted like roasted chestnuts, her qi-gathering pills glowed faintly pink, and tonight her battered bronze pill furnace was hiccupping.

“Hold together, little stove,” she whispered, waving a palm-leaf fan over the gentle embers. “Just one Foundation Pill so Elder Zhou stops threatening to assign me to weed the radish fields.”

Pop! Crack!

Instead of jade smoke, a fountain of golden sparks burst from the brass lid. Out tumbled a round, furious puffball of crimson feathers no larger than a steamed bun, wearing half a glowing eggshell like a tiny tilted hat.

“Chirp!” it announced indignantly, sneezing a perfect ring of lotus-shaped flame that toasted A-Ning’s last rice cake to golden perfection.

A-Ning stared at the baby fire-phoenix perched on her spoon. “Well,” she whispered. “I suppose you aren’t a radish.”`,

`Chapter 2 · The Spirit Herb Thief

Hiding a mythical phoenix chick inside an outer-sect dormitory turned out to be impossible.

By dawn, Little Spark had eaten three dew-lotus petals, set the broom slightly on fire, and fallen asleep curled inside A-Ning’s teacup with only two crimson tail-feathers sticking out like bookmarks.

When Elder Zhou marched into the herb courtyard to inspect the prized Thousand-Year Snow Grass, the frost-covered flower was mysteriously missing its leaves.

“Who dared touch the Snow Grass?!” the Elder thundered.

From inside A-Ning’s wide sleeve came a tiny, unmistakable burp—accompanied by a puff of shimmering snowflakes and glowing embers.

A-Ning coughed loudly to cover the sound. “Perhaps… the winter wind was unusually hungry, Elder?”

Elder Zhou narrowed his eyes—then froze as a single drop of golden dew fell from A-Ning’s sleeve onto a withered spirit orchid, causing twelve luminous silver blossoms to burst open at once.`,

`Chapter 3 · The Midnight Alchemy Contest

Word of the miraculous orchid reached the Sect Leader before noon. Suddenly A-Ning found herself entered into the Autumn Alchemy Trial against twenty-four prodigies from the Inner Peak.

Across the stone plaza, proud disciples ignited roaring blue spirit-fires beneath gleaming crystal cauldrons. A-Ning set down her dented bronze pot. Inside her collar, Little Spark poked out its tiny head, dark eyes sparkling with fierce loyalty.

“We don’t have to win,” A-Ning murmured, gently stroking the warm downy crest. “Let’s just make something kind.”

She dropped in humble valley honey, wild osmanthus flowers, and spring frost dew. Beneath the furnace, Little Spark leaned down and blew a single, feather-soft breath of pure vermilion phoenix flame.

The scent of warm sweet blossoms rolled across the entire mountain square. Even the stone lanterns along the courtyard flickered brighter, as though greeting an ancient sovereign.`,

`Chapter 4 · A Pill Made of Starlight

When the bronze lid lifted, nine translucent golden pills floated slowly upward like tiny captured moons, trailing ribbons of warm crimson stardust.

The judges stood up so fast their jade benches scraped the tiles.

“Nine-Pattern Spirit-Soothing Elixirs!” gasped the Grand Alchemist. “Not a trace of fire poison—even a wounded core meridian could drink these like morning tea!”

A proud inner-sect rival marched forward, sneering. “Impossible! She must have hidden an illegal artifact inside her sleeve!”

Before A-Ning could step back, Little Spark hopped proudly onto her shoulder, puffed its round feathered chest out twice its size, and let out a clear, bell-like cry that echoed across seven misty peaks.

Every flame in the plaza bowed toward the tiny bird. The rival’s jade medallion quietly cracked in half.

A-Ning hurriedly cupped her hands around the indignant chick. “He’s just very sensitive about people shouting near his naps!”`,

`Chapter 5 · Hearth of the Little Phoenix

After that day, nobody sent A-Ning to weed the radish fields again.

Instead, the Sect Leader gifted her the sunlit eastern pavilion beside the lotus pond, where a silver lantern burned all night and baskets of sweet dew-berries waited on the porch.

Patients traveled across three provinces for A-Ning’s gentle pills—not only cultivators recovering from sword wounds, but also village grandparents with aching knees and stray foxes with frostbitten paws.

Little Spark eventually grew three whole inches taller—still small enough to ride on A-Ning’s hair bun whenever she gathered herbs in the morning mist.

Whenever snow began to fall across Bamboo Valley, the tiny phoenix would spread its glowing golden wings above the courtyard, turning winter frost into warm, sparkling starlight.`],

// 20 · F7 Xianxia · Shelf 3 (Immortal Trials)
['Cloud-Treading Jade Slip','☁️',
`Chapter 1 · Trapped in the Sunken Pavilion

Every hundred years, the Moon-Mist Secret Realm opened for three days, and every hundred years, disciples raced inside armed with talismans and pride.

Bai Zhi carried neither. He had brought a folding lantern, a pouch of jujube sweets, and a map drawn by his blind grandfather.

When the jade gateway slammed shut behind an ancient stone bridge, Bai Zhi found himself sharing a quiet bamboo courtyard with Lin Xuan—the frostiest sword prodigy of the Northern Peak, whose arm was bleeding from a spirit-beast ambush.

“Leave,” Lin Xuan said coldly, leaning on his silver sword as thunder rumbled across the violet horizon. “The trials ahead reward only the strongest.”

Bai Zhi sat down on the moss-covered step, unwrapped clean linen, and offered a warm jujube sweet. “The realm’s inscription says nothing about strength. Look at the carving on the moon gate.”`,

`Chapter 2 · The Bridge of Lanterns

Carved faintly beneath blooming cloud-lotus vines were eight ancient characters: *Those who carry light for another cross the sea of mist.*

Lin Xuan stared at the inscription, then at the clumsy bandage Bai Zhi had just tied in a neat little bow around his wrist.

“Ridiculous,” he muttered—yet his ears turned faintly pink beneath his silver hair crown.

Ahead lay a bottomless chasm veiled in swirling clouds. Floating paper lanterns drifted far below, flickering out whenever a traveler tried to leap across using raw sword-qi.

Bai Zhi lit his folding lantern and held it high. Immediately, twelve pale lanterns rose from the mist like curious fireflies, forming shimmering stepping-stones beneath their boots.

“Walk beside me,” Bai Zhi smiled. “If I slip, catch my sleeve.”

Lin Xuan reached out—and instead of catching Bai Zhi’s sleeve, quietly clasped his hand.`,

`Chapter 3 · The Echoing Library of Clouds

At the center of the secret realm stood a towering library suspended between twin waterfalls of starlight.

Inside, thousands of jade slips drifted slowly through the air like glowing willow leaves. Each slip whispered memories of ancient cultivators—some boasting of conquered empires, others weeping over friends they had abandoned in the race for immortality.

A tall silver mirror blocked the inner altar. When Lin Xuan stepped before it, the glass showed a lonely peak buried in eternal snow, where an immortal sat forever with no one left to pour him tea.

Lin Xuan’s grip on his sword tightened.

Then Bai Zhi stepped beside him into the mirror’s frame. Instantly, the snow in the reflection melted into blooming peach trees, and two warm lanterns glowed beside a wooden table.

The silver mirror chimed softly and parted like silk curtains.`,

`Chapter 4 · The Nine-Color Heavenly Trial

Above the altar hovered the Cloud-Treading Jade Slip—and guarding it was the realm’s final storm.

Sheets of silver rain and azure lightning poured through the open skylight. A colossal phantom dragon coiled from the clouds, its voice booming like mountain thunder:

“One inheritance. Two mortals. Which of you claims the Jade Slip?”

Lin Xuan drew his sword in a flash of bright frost-light—not to strike Bai Zhi, but to plant himself squarely in front of the glowing rain so not a single spark touched Bai Zhi’s shoulders.

“Give it to him,” Lin Xuan called up into the storm. “He is the one who read the gate.”

“No!” Bai Zhi laughed, stepping forward to hold his little lantern beside Lin Xuan’s silver blade. “We didn’t walk across a chasm of clouds just to split up at the door! Keep your inheritance if it only has room for one!”

The phantom dragon paused. Then its fierce golden eyes crinkled into an unmistakably delighted grin.`,

`Chapter 5 · Two Shadows Above the Sea of Clouds

With a chime like jade bells, the single glowing slip split seamlessly into twin crescent pendants—one warm amber like lantern light, one cool silver like starlight frost.

When the secret realm opened at dawn, waiting elders braced themselves for bruised, exhausted survivors.

Instead, two young disciples strolled casually out of the morning mist, sharing a paper bag of jujube sweets while a gentle cloud drifted obediently beneath their boots.

From that spring onward, the Northern Peak was no longer the coldest mountain in the cultivation world. Someone planted a peach tree beside the training cliff, hung a paper lantern by the doorway, and left two teacups warming on the stone table beneath the endless stars.`],

// 21 · F8 Wuxia · Shelf 1 (Jianghu Legends)
['Rain at Bamboo Inn','🎋',
`Chapter 1 · Three Masters and One Teapot

Autumn rain drummed steadily against the emerald bamboo grove surrounding Quiet Ford Inn.

Inside, lanterns swayed gently from cedar beams while Innkeeper Zhou hummed softly and rinsed four clay cups with boiling spring water. Nobody in the Jianghu suspected that this mild-mannered man in a patched indigo apron had once been the legendary Crimson Blade of the Southern Passes.

The wooden doors flew open in a gust of wet wind and drifting bamboo leaves.

In strode three infamous rivals at the exact same instant: Madam Willow of the Silver Needle Sect, Iron Palm Zhao from the Northern Fortress, and Young Master Bai with his jade folding fan.

Every hand hovered near a hidden weapon.

“Welcome, esteemed guests,” Innkeeper Zhou said warmly, sliding a tray of steaming chrysanthemum tea across the pine table. “Leave your raincoats by the stove. The bamboo-shoot noodles will be ready in five minutes.”`,

`Chapter 2 · The Missing Sword Manual

Thunder cracked outside as lightning briefly lit the mist-shrouded cliffs.

“Nobody touches the noodles,” Iron Palm Zhao growled, slamming a heavy gauntlet onto the bench. “The *Nine-Winds Sword Manual* vanished from Prefect Sun’s vault at dusk. One of you two stole it!”

“Please,” Madam Willow laughed softly, twirling a silver hairpin that gleamed like frost. “Why would I steal a manual whose third stance you’ve been practicing backward for ten years?”

Young Master Bai snapped open his painted fan. “Calm yourselves. Look at the floor—fresh red clay from the northern cliff trail. Someone already hid the scroll inside this very inn.”

All three martial masters froze and turned their sharp gazes toward the kitchen counter.

Innkeeper Zhou carefully lifted the bamboo steamer lid. A cloud of fragrant white steam rose around his gentle smile. “Actually,” he said, “I did find a damp scroll wedged under the woodshed eaves earlier. I set it beside the stove so it wouldn’t mildew.”`,

`Chapter 3 · Tea Poured in the Middle of a Duel

Chaos erupted in a heartbeat.

Iron Palm Zhao lunged forward with a gust of roaring wind; Madam Willow flicked three silver needles sparkling through the lantern light; Young Master Bai swept his fan in an arc of razor-sharp air.

Innkeeper Zhou did not draw a sword. He didn’t even drop his ladle.

With one effortless half-step between two falling raindrops from the leaky eaves, he tapped Zhao’s wrist with a wooden chopstick, caught all three silver needles cleanly inside a stoneware saucer, and floated a steaming porcelain bowl straight onto Bai’s open fan without spilling a drop of clear broth.

Every lantern flame in the inn stood perfectly still.

Three of the deadliest masters in the martial world stared wide-eyed at their bowls of bamboo-shoot noodles—each topped with a perfectly centered, glowing poached egg.`,

`Chapter 4 · What Was Really Written Inside

Madam Willow was the first to find her voice. “That footwork… *Stepping Across Autumn Water*! You are Senior Zhou—the Crimson Blade who vanished twelve years ago!”

Zhou sighed, untying his apron and sitting down beside the charcoal brazier. “I retired because fighting over ink and paper gave me a terrible headache. Open the scroll if you like—you’ll see why I laughed.”

Young Master Bai unrolled the dried silk sheet under the golden lamp.

There were no secret killing moves inside. Only neat rows of careful ink characters listing thirty-seven village granaries, medicinal tea recipes for winter fever, and an old master’s cheerful postscript: *To whichever hot-headed fool steals this scroll—go home and cook dinner for your mother.*

Iron Palm Zhao stared for a long moment. Then his booming laugh shook the bamboo rafters.`,

`Chapter 5 · A Lantern Left Lit for Travelers

By midnight the storm had softened into a quiet drizzle tapping softly on bamboo leaves.

No swords were drawn at Quiet Ford Inn that night. Instead, Madam Willow traded medicinal herb notes with the innkeeper, Young Master Bai painted a fresh moon-and-bamboo sign for the front gate, and Iron Palm Zhao chopped enough firewood behind the kitchen to last until spring.

At dawn, when the mist lifted off the mountain road, the three masters bowed deeply from the stone bridge before going their separate ways.

Inside the warm timber doorway, Innkeeper Zhou poured himself a cup of fresh jasmine tea, hung a bright crimson lantern beneath the eaves, and waited calmly for the next traveler caught in the rain.`],

// 22 · F8 Wuxia & Classics · Shelf 2 (Four Great Classics)
['The Stone Monkey’s Peach Banquet','🍑',
`Chapter 1 · Keeper of the Immortal Orchard

Long ago, when Sun Wukong—the Great Sage Equal to Heaven—was still learning how terribly dull celestial bureaucracy could be, the Jade Emperor tried to keep him out of mischief by putting him in charge of the Queen Mother’s Immortal Peach Garden.

It was a bit like asking a cheerful whirlwind to babysit a bakery.

Wukong perched high on a gnarled branch beneath pink drifting blossoms, golden staff tucked neatly behind his ear the size of an embroidery needle. All around him glowed three thousand six hundred peach trees, heavy with fruit that ripened once every three thousand, six thousand, and nine thousand years.

“Just one,” the Monkey King reasoned cheerfully, biting into a peach as bright as a sunrise lantern. “An orchard keeper must check the quality of the harvest!”

By afternoon, every single ripe nine-thousand-year peach had been thoroughly quality-checked.`,

`Chapter 2 · The Uninvited Guest

At sunset, seven graceful jade maidens floated down on painted clouds carrying woven baskets for the Grand Peach Banquet.

“Wait a moment!” Wukong called out, springing neatly from the blossoms with his bright golden eyes twinkling. “Who has been invited to this fine feast?”

The fairies listed the Four Heavenly Kings, the Bodhisattvas, the Dragon Kings of the Four Seas, the Star Lords of the Milky Way, and every immortal across thirty-three heavens.

“And what about the Great Sage Equal to Heaven?” Wukong asked, tilting his head.

The maidens exchanged nervous glances. Nobody had written his name on the jade scroll.

Wukong chuckled—a bright, dangerous sound like distant mountain thunder—and with a single playful sweep of his hand cast a gentle freezing spell so the fairies stood smiling like porcelain dolls while he bounded straight toward the Jade Pool Palace.`,

`Chapter 3 · Jade Wine and Laughing Stars

The banquet hall blazed with phoenix lamps, carved lotus pillars, and tables laden with dragon-liver pastries and fragrant immortal wine.

Wukong plucked three golden hairs from his wrist, blew a warm puff of breath, and sent the sleepy palace attendants into sweet dreams. Then he strolled down the shining marble aisle sampling cups of jade-flower wine as casually as a traveler at a village fair.

“Marvelous!” he laughed, tossing a sparkling star-plum into the air and catching it in his teeth. “If they forgot to invite me, I’ll simply bring the party home to my little monkeys on Flower-Fruit Mountain!”

Tucking two crystal flagons beneath his crimson sash, the Stone Monkey tumbled merrily out into the cloud-swept palace gardens—and accidentally wandered straight into Laozi’s golden alchemy pavilion, where a glowing furnace hummed with starlight pills.`,

`Chapter 4 · Thunder Over the Southern Sky Gate

When the Heavenly Court discovered empty peach branches, empty wine jars, and a very cheerful note signed *The Great Sage Was Here*, ten thousand celestial soldiers marched across the starry sky with blazing banners and rolling drums.

Lightning split the clouds above Flower-Fruit Mountain.

Standing atop the waterfall cave in golden chainmail and phoenix-feather cap, Sun Wukong spun his Ruyi Jingu Bang until it shone like a blazing comet.

“Come then!” he cried, grinning into the storm wind as blossoms swirled around his scarlet cape. “You gave me a grand title with an empty seat—now see whether the sky itself can hold a free spirit!”

With a single somersault of a hundred and eight thousand li, he leaped straight into the roaring clouds, turning heavenly thunder into music.`,

`Chapter 5 · A Legend Waiting on the Shelf

Centuries later, after five hundred years beneath Five-Element Mountain and eighty-one trials along the dusty road to the West, the mischievous Stone Monkey would become the fiercest protector a gentle monk ever walked beside.

Even now, whenever spring peach blossoms drift past an open library window or distant thunder rolls across a moonlit sky, readers still smile and listen for the clink of a golden staff and a fearless laugh echoing down from the clouds.`],

// 23 · F8 Wuxia & Classics · Shelf 3 (Strange Tales)
['The Painted Lantern Fox','🦊',
`Chapter 1 · Snow on the Paper Mill Road

Young scholar Pei lived in a crooked cottage at the edge of Pine Brook, earning his winter rice by painting paper lanterns for the Lantern Festival.

He had no gold, no warm fur cloak, and very little firewood—only three worn wolf-hair brushes and a heart far too soft for winter.

One freezing evening as snow drifted thickly beneath a pale crescent moon, Pei heard a faint whimper beside the frozen reeds. Caught in a hunter’s iron snare was a snow-white fox with eyes as bright as warm amber candlelight.

Pei knelt in the snow, pried open the rusted iron with frozen fingers, and wrapped his own thin scarf around the fox’s hurt paw.

“Run deep into the hills,” he whispered gently. “Wait until spring before coming near the village again.”

The white fox looked back once through the swirling snowflakes, bowed its silver-tipped head like a polite guest, and vanished into the mist.`,

`Chapter 2 · The Ink That Moved at Midnight

Three nights later, wind rattled the paper panes while Pei sat painting a grand lotus lantern by the last stub of a tallow candle.

Too tired to finish the background, he laid his brush beside the inkstone and fell asleep with his cheek on his folded arms.

At the third watch of the night, soft laughter chimed like glass bells.

Pei blinked awake—and stared in wonder. Sitting politely on the edge of his wooden desk was a slender girl in a snow-white embroidered cloak, her ink-black hair pinned with a tiny amber bell. Beside her, the painted koi fish on his wet paper lantern had swum straight off the silk and were gliding gracefully through the air like glowing golden bubbles!

“Your brushwork is very honest, Master Pei,” the girl said with a mischievous smile. “Though your lotus petals could use a touch more moonlight.”`,

`Chapter 3 · Courtyard of Living Lanterns

She dipped one slender finger into his saucer of crimson cinnabar ink and touched the lantern rim.

Instantly, every paper lantern stacked in Pei’s humble workshop flickered alight without a single candle! Tiny painted cranes spread bright wings and circled the rafters; a miniature painted peach tree bloomed warm pink sparks above the hearth; and a kettle of rainwater began to steam with the sweet fragrance of mountain osmanthus tea.

“Who are you?” Pei breathed, forgetting to be afraid.

“A traveler who owes you a scarf,” replied Miss Bai, gently tugging the familiar frayed blue wool wrapped neatly around her wrist. “For thirty nights until the Lantern Festival, let me grind your ink.”

That winter, Pei’s crooked cottage was the warmest house in Pine Brook—filled with glowing paper fish, softly rustling blossoms, and a fox-spirit who insisted on arguing about poetry until sunrise.`,

`Chapter 4 · The Festival of Ten Thousand Lights

On the fifteenth night of the first lunar month, the town square shone like a fallen galaxy.

When Pei hung his lanterns beneath the old willow bridge, crowds fell completely silent. Inside the glowing silk frames, painted cranes appeared to tilt their heads at laughing children, painted blossoms swayed to the rhythm of passing drums, and a subtle warm mist kept every passerby’s hands cozy despite the February frost.

A wealthy magistrate offered fifty taels of silver for the grandest fox-and-moon lantern.

“I cannot sell that one,” Pei said softly, touching the warm bamboo frame. “It belongs to a friend.”

At the edge of the crowded bridge, beneath falling snow and soaring crimson sky-lanterns, a girl in a white cloak held up a glowing lotus lamp and smiled at him across the river of light.`,

`Chapter 5 · Two Brushes Beside the Window

When spring thawed Pine Brook, neighbors whispered that the poor lantern-painter had moved into a bright courtyard draped in wisteria vines, where his lanterns never went out in the wind.

Sometimes on rainy evenings, villagers passing the moon gate swore they saw two silhouettes painting together beside the warm lamp—one steady human hand tracing mountains, and beside him a laughing companion whose shadow occasionally flicked a fluffy snow-white tail.

And on every doorstep in Pine Brook hung a small amber lantern painted with a smiling fox, lighting lost travelers safely home through the dark.`],

// 24 · F1 Group Pet · Bonus Multi-Chapter Novel
['Little Dumpling of the Demon Sect','🥟',
`Chapter 1 · Five Terrifying Uncles and One Missing Shoe

No martial artist dared approach Crimson Peak, headquarters of the dreaded Eclipse Demon Sect. Legends said its Five Elders could shatter boulders with a sigh and make crying babies fall silent from ten miles away.

Which was why it was deeply awkward when all five elders knelt in a panicked circle around a four-year-old boy who had wandered through their deadly Poison Mist Array clutching a half-eaten sesame bun.

“My shoe fell in the shiny green puddle,” Little Tuanzi announced solemnly, pointing at the Ten-Thousand-Venom Pond.

First Elder—the Blood-Handed Asura—immediately fainted in slow motion.

Second Elder, master of dark poisons, lunged forward and scooped the chubby toddler up as gently as a cracked porcelain egg. “Did the mist touch your nose?! Did you swallow any?! Bring sweet pear soup immediately!”

Tuanzi patted the scary elder’s beard with a sticky crumb-covered palm. “Grandpa’s hair is so soft. Do you sell dumplings here?”`,

`Chapter 2 · Reforming the Skull Fortress

By the end of the first week, the Eclipse Demon Sect had undergone a catastrophic aesthetic crisis.

Because Tuanzi said the iron skull torches looked “a little chilly at night,” Third Elder spent three sleepless evenings carving two hundred smiling bunny lanterns out of spirit-wood.

Because Tuanzi loved swinging on the massive obsidian throne, Fourth Elder upholstered the jagged dragon armrests in fluffy white rabbit fur and hung wind chimes from the ceiling spears.

And when the stoic Sect Leader himself—the legendary Demon Lord Shen—returned from secluded cultivation expecting bloody battle reports, he found his five fearsome generals crouched anxiously in the courtyard trying to teach a toddler how to fold a paper crane.

Tuanzi trotted straight over, hugged the Demon Lord’s armored knee, and held up a crooked, slightly squished steamed bun.

“Tall Uncle, you look hungry! I saved you the biggest one!”

The Demon Lord stared at the bun. Then he slowly knelt in the sunlit grass, took a solemn bite, and declared to the stunned sect: “Increase the kitchen budget tenfold.”`,

`Chapter 3 · The Righteous Alliance Attacks (At Naptime)

Disaster struck on Tuesday afternoon—precisely ten minutes after Tuanzi had been tucked under his cloud-patterned quilt.

Three hundred righteous swordsmen stormed up the mountain path blowing war horns and shouting challenges.

Before the first trumpet finished its note, a terrifying aura of five peak-realm grandmasters rolled down the stone staircase like a quiet snowstorm.

“Lower your voices,” Demon Lord Shen whispered icily from the archway, holding a wooden rattle in one hand and his dark sword in the other. “The child is sleeping.”

“What foul trickery is this?!” shouted the Righteous Alliance Leader.

From behind the carved door came a sleepy little yawn. Tuanzi wandered out rubbing his eyes, dragging a giant plush tiger taller than himself. “Are the guests here for afternoon tea? Uncle Two made osmanthus pudding!”

Three hundred righteous heroes watched in absolute silence as the deadliest Demon Lord under heaven hurriedly bent down to pull Tuanzi’s stray sock back up.`,

`Chapter 4 · Tea, Pudding, and Peace Treaties

An hour later, the historic Crimson Peak Peace Accord was signed—mostly because Tuanzi insisted everyone wash their hands before eating pudding and sit nicely at the long courtyard tables.

The Righteous Alliance Leader discovered that Second Elder’s osmanthus pudding actually cured his chronic winter cough. Third Elder traded lantern-carving tips with the Beggar Sect’s junior disciples. And Tuanzi sat proudly on Demon Lord Shen’s shoulders, handing out mandarin oranges to every visitor like a tiny emperor inspecting his orchard.

“He really has no spiritual root at all?” whispered the astonished Abbot of Lotus Temple.

“None,” Demon Lord Shen answered proudly, wiping a smudge of sweet syrup off Tuanzi’s cheek. “And yet he has conquered the entire Jianghu without throwing a single punch.”`,

`Chapter 5 · Lanterns Over Crimson Peak

Nowadays, travelers passing beneath Crimson Peak no longer hurry past in terror.

Instead, they pause to admire the warm golden lanterns glowing all the way down the mountain trail, and the smell of fresh sesame buns drifting on the evening breeze.

If you listen closely when the stars come out, you can still hear five infamous Demon Elders arguing passionately in the courtyard over whose turn it is to read the bedtime story—while the little dumpling of Crimson Peak sleeps soundly beneath a warm quilt, surrounded by the fiercest, gentlest family in the world.`],

// 25 · F2 Horror / Infinite Flow · Bonus Multi-Chapter Novel
['Night Train No. 44','🚂',
`Chapter 1 · The Rulebook in Crimson Ink

[SYSTEM NOTICE: Welcome to Instance #44 — Midnight Express. Survive until Terminal Station. Do not break the Passenger Rules.]

Outside the frost-rimmed carriage windows rolled an endless sea of violet mist lit by swaying pale lanterns. Twelve terrified players clutched their seat numbers as the brass bell chimed midnight.

Shen Mo—a calm midnight archivist who had spent six years cataloging haunted folktales—adjusted his round spectacles and read the laminated Passenger Rules card carefully:

*Rule 1: Do not look at the ticket collector when the lamps turn blue.*
*Rule 2: If a child asks for a sweet in Car 4, give nothing.*
*Rule 3: Never sit in Seat 13.*

“Wait a second,” Shen Mo murmured, flipping the card over under his warm pocket flashlight. “The printing ink on Rule 2 is smeared backward. Someone changed it after the train departed.”`,

`Chapter 2 · The Weeping Ticket Collector

The overhead carriage lamps suddenly dimmed to eerie cyan blue.

Heavy footsteps echoed down the narrow wooden aisle. Clack. Clack. Clack. A towering figure in a tattered 1930s conductor’s coat stopped beside the shivering passengers, lifting a brass hole-punch that dripped icy frost.

Everyone squeezed their eyes shut, praying silently.

Except Shen Mo noticed the conductor’s ghostly sleeve was caught on a loose brass luggage hook—and a tiny torn photograph of a smiling little girl had slipped onto the carpet near Seat 13.

Calmly keeping his gaze respectfully on the floor, Shen Mo picked up the faded photo, dusted it clean with his handkerchief, and held it upward with both hands.

“Excuse me, Conductor,” Shen Mo said quietly. “You dropped something important.”

The frost stopped spreading. The glowing blue lamps flickered gently back to warm amber gold. A trembling translucent hand took the photograph, and the dread conductor whispered: “Car Four… don’t let the false attendant fool you.”`,

`Chapter 3 · Tea in Carriage Four

Carriage Four was freezing cold and lined with mirrored windows showing rainstorms from sixty years ago.

Sitting alone on a velvet bench was a pale little boy swinging two polished shoes that didn’t quite reach the floor. Beside him stood a smiling attendant whose shadow had far too many elbows.

“Would you like to buy a warm sweet from me, passenger?” the shadow-attendant hissed sweetly.

The little boy stared down at his empty lap, shivering.

Shen Mo remembered the conductor’s photograph—and the altered Rule 2. He ignored the smiling monster completely, walked straight to the quiet boy, and placed two wrapped ginger candies from his coat pocket onto the bench.

“Your father is two cars ahead checking tickets,” Shen Mo said warmly. “He wanted me to tell you he kept your picture safe.”

The shadow-attendant shrieked as golden lantern light poured suddenly from the child’s delighted smile, shattering the false reflection across every windowpane.`,

`Chapter 4 · Seat 13 Opens a Door

[SYSTEM ALERT: Hidden Plot Unlocked! True Origin of Night Train No. 44 Discovered.]

With the blizzard outside howling and the ghostly train accelerating toward a broken misty bridge, the remaining players braced for the final terror.

Instead, the tall conductor stepped softly into Carriage Four. For the first time in half a century, father and son saw each other clearly beneath the swaying amber lamps.

The conductor removed his peaked cap and bowed deeply to Shen Mo. “Seat 13 is not cursed, young sir. It was simply the seat where we were supposed to wait for the dawn train home.”

He pulled the silver whistle cord once. A clear, warm chime echoed through the violet mist, and golden morning sunlight began to melt the frost along the carriage roof.`,

`Chapter 5 · Dawn at the Moonlit Platform

When the brass doors slid open with a gentle hiss of steam, the passengers stepped out onto a peaceful brick station bathed in pale pink sunrise.

[SYSTEM: Instance Cleared — S+ Rank! Reward: Brass Conductor’s Whistle (Calms restless spirits).]

“How on earth did you clear a Nightmare-tier survival train without drawing a single weapon?!” another player gasped, staring at Shen Mo in disbelief.

Shen Mo tucked the warm brass whistle into his coat pocket and glanced back as Night Train No. 44 faded softly into drifting morning clouds, two small waving shadows visible in the glowing rear window.

“Most ghost stories,” Shen Mo smiled, “are just letters that waited a long time for someone to read them to the end.”`],

// 26 · F3 Historical / Palace · Bonus Multi-Chapter Novel
['The Empress Dowager’s Secret Kitchen','🥮',
`Chapter 1 · Scallion Pancakes in the Cold Palace

Lin Wan woke up in the quietest, dustiest courtyard of the Imperial Palace with two immediate problems: she was apparently a disgraced minor consort exiled to the Cold Palace, and she was terribly hungry.

Fortunately, in her previous life she had owned a beloved late-night pastry shop in Suzhou.

By dusk she had swept out the brick stove, harvested wild green onions from the cracked garden wall, and borrowed half a scoop of flour from a sympathetic palace cat who traded it for chin scratches.

Sizzle!

The intoxicating aroma of flaky golden scallion pancakes and sizzling sesame oil drifted straight over the crimson garden wall, right past the imperial peony pavilion, and directly under the nose of a very tired young Emperor escaping a three-hour tax debate.

A tall shadow in black-and-gold dragon robes appeared atop the plum-blossom wall.

“Is someone,” Emperor Zhao asked softly, “making midnight pastries without reporting to the Imperial Kitchen?”`,

`Chapter 2 · The Midnight Bargain

Lin Wan did not panic. She slid a hot, crisp golden pancake onto a chipped blue porcelain plate and held it up beside a steaming cup of roasted barley tea.

“Your Majesty,” she offered politely, “if you climb down from the peach tree before breaking a branch, I will share the crispy edge piece.”

Emperor Zhao—who had eaten nothing since noon except cold ceremonial ginseng soup because every minister was watching his table—hesitated for exactly two seconds.

Then the ruler of the Nine Provinces hopped gracefully into the Cold Palace weeds, sat on an overturned wooden stool, and ate three scallion pancakes in reverent silence.

A plump orange palace cat jumped straight onto the imperial lap and began purring loudly.

“Name your reward,” Emperor Zhao said at last, wiping a stray sesame seed from his sleeve. “Silk? Jade? A palace near the lotus lake?”

“A decent copper steamer,” Lin Wan said immediately, “two jars of sweet osmanthus honey, and permission to plant strawberries by the well.”`,

`Chapter 3 · The Grand Chancellor’s Ambush

Within a month, the Cold Palace had become the worst-kept secret in the forbidden city.

Every evening when palace lanterns lit the cherry-blossom corridors, mysterious silhouettes crept toward the western gate: the stern Empress Dowager pretending to inspect the moon, the frosty Commander of the Imperial Guard claiming to patrol for stray foxes, and finally the sharpest critic of all—Grand Chancellor Wei, who marched in unannounced intending to scold the Emperor for neglecting affairs of state.

Lin Wan calmly placed a warm porcelain bowl of handmade snow-pear and osmanthus cake before the furious old scholar.

“My grandmother in Jiangnan used to make this when the spring rains made her joints ache,” she murmured gently.

Chancellor Wei raised one trembling spoonful. His stern white eyebrows softened immediately. He stared at the glowing golden syrup for a long, quiet moment—then pulled out his brush and approved three famine-relief proposals on the spot while asking softly if she could wrap two extra pieces for his wife.`,

`Chapter 4 · The Autumn Moon Banquet

When foreign envoys arrived for the Mid-Autumn Festival expecting chilly diplomatic tension, Emperor Zhao shocked the entire court by entrusting the final dessert course to the quiet courtyard beside the western well.

Under ten thousand crimson silk lanterns swaying in the evening breeze, attendants carried out delicate lotus-shaped mooncakes glazed like glowing amber jade—each filled with toasted pine nuts, sweet red bean, and fragrant autumn osmanthus.

The stern northern envoy took one bite, paused, and burst into delighted laughter. “A court whose kitchen holds such warmth must surely be a generous friend!”

Above the marble terrace, pink autumn blossoms drifted through the lantern light. Emperor Zhao quietly slipped away from the cheering banquet hall and found Lin Wan sitting on the garden steps sharing warm milk tea with the orange palace cat.

“The treaty is signed,” he told her softly, holding out a small carved jade hairpin shaped like a blooming strawberry blossom. “And my ministers unanimously petitioned to rename your courtyard.”`,

`Chapter 5 · Hearth Beneath the Cherry Blossoms

They called it the *Pavilion of Warm Lamps*.

Lin Wan still refused to spend her mornings competing over embroidered silk or palace gossip. Instead, she planted sweet strawberries along the marble terrace, taught three cheerful young palace maids how to fold flaky lotus pastries, and kept a charcoal kettle humming whenever winter snow fell over the gilded roofs.

And every evening after the final court memorial was stamped, the Emperor still walked alone beneath the lantern-lit blossoms to claim his favorite wooden stool—and the crispiest corner of whatever was baking in the secret kitchen.`],

// 27 · F4 Quick Transmigration · Bonus Multi-Chapter Novel
['System 007 Wants a Vacation','✨',
`Chapter 1 · [DING! Please Follow the Script!]

[SYSTEM 007: Alert! Host Su Yan, this is World #14 — Domineering CEO Romance! According to the plot, you must throw this cold glass of water at the male lead and run dramatically into the thunderstorm!]

Su Yan blinked at the hovering holographic blue window floating beside a very fancy crystal chandelier. Then he looked at the exhausted CEO across the dining table, who had dark circles under his eyes and looked like he hadn’t slept since Tuesday.

“Wait,” Su Yan whispered to the glowing system orb perched on his shoulder. “If I throw cold water on him, we’ll both spend forty chapters misunderstanding each other while I catch pneumonia.”

[SYSTEM 007: That is literally the melodrama KPI! My annual bonus depends on at least twelve tragic glances in the rain!]

Su Yan set the water glass neatly beside a hot bowl of chicken noodle soup and pushed it across the table. “Mr. Gu, your assistant told me you skipped lunch. Eat before it gets cold. Also, the rival company forged that contract—here’s the email timestamp.”

CEO Gu stared at him. Then he picked up his spoon, smiled for the first time in three hundred pages, and muttered: “You’re the only sensible person in this entire city.”

[SYSTEM 007: ...WAIT. Why did the Happiness Meter just jump to 100%?!]`,

`Chapter 2 · World #15 — The Mecha Academy Speedrun

[SYSTEM 007: Okay, fine, that worked somehow! Next stop: Interstellar Starlight Academy! You are the jealous rival meant to sabotage the genius cadet’s silver mecha before the tournament!]

Stars wheeled glittering outside the curved viewport of Orbital Campus 9. Holographic star-charts rotated overhead while metallic training drones zipped across the zero-gravity courtyard.

Su Yan found the quiet genius cadet hunched under an open mecha cockpit at 2:00 a.m., trying to hold a heavy plasma wrench with bruised knuckles.

Instead of loosening a bolt, Su Yan hopped up onto the wing, held a bright flashlight steady, and passed over a cold bottle of peach-flavored star-soda.

“Your left stabilizer coil is vibrating by three millimeters,” Su Yan pointed out cheerfully. “Swap it with my spare titanium bracket—I brought two.”

The genius cadet blinked wide starry eyes. “Wait… aren’t we rivals?”

“Only on the schedule,” Su Yan grinned. “If we tie for first place, the academy has to give us both the three-week beach vacation pass.”

[SYSTEM 007: *frantically writing notes* Hold on—is honest teamwork actually faster than villain schemes?!]`,

`Chapter 3 · World #16 — Midnight at the Vampire Castle

Rain lashed the gothic spires of Mooncrest Manor while crimson candles flickered along velvet halls.

[SYSTEM 007: Listen, Host, I checked my manual! If we clear one more world with Zero Tragic Misunderstandings, Headquarters gives us BOTH a paid vacation in the Starlight Library!]

“Deal!” Su Yan whispered, stepping lightly down the grand staircase with a basket of warm garlic-free croissants and an umbrella.

In the moonlit conservatory, the notoriously moody Vampire Duke stood staring dramatically at the storm clouds, rehearsing a three-page speech about eternal loneliness.

“Good evening, Your Grace,” Su Yan called cheerfully. “I noticed the east roof tiles are leaking straight onto your favorite rosebushes. Want to help me patch them before the roses drown? I brought hot cocoa.”

The ancient immortal froze mid-monologue. He looked at the warm mug steaming in the chilly castle air, then at his prized silver roses.

Five minutes later, the fearsome Lord of Night was holding an umbrella over Su Yan while grumbling softly about which rosebushes preferred extra mulch.`,

`Chapter 4 · The System Awards Banquet

[SYSTEM ALERT: Mission Streak Complete! S-Rank Efficiency Unlocked! Opening Portal to Vacation Dimension…]

A swirling ring of starlight and golden clockwork gears unfolded in mid-air. Out stepped a miniature chibi-sized glowing blue robot wearing tiny sunglasses and clutching two boarding passes.

“Host!” System 007 cheered, zooming happily in circles and trailing glittering pixels. “Headquarters promoted me to Senior Cozy Guide! No more slapping scenes, no more cliffhanger rainstorms, no more amnesia car crashes!”

Su Yan laughed, catching the jubilant little orb in his palms. “Where did you book our tickets, 007?”

“A giant moonlit library floating between worlds! They have jasmine tea, a sleeping white cat, and shelves full of stories where everybody gets a warm dinner!”`,

`Chapter 5 · Out of Office Forever

On the top balcony of a luminous library overlooking an ocean of stars, Su Yan reclined in a cushioned armchair sipping brown-sugar milk tea while flipping gently through a glowing storybook.

Beside his teacup floated System 007, wearing a miniature knitted scarf and solemnly updating one last holographic notification:

[SYSTEM 007: Current Mission — Enjoy your book. Drink warm tea. Take a break whenever you like. Time limit: None.]

Su Yan smiled, turned the page, and watched a golden shooting star streak gracefully across the quiet night sky.`],

// 28 · F5 Danmei · Bonus Multi-Chapter Novel
['Plum Wine Under the Moon Gate','🌙',
`Chapter 1 · Letters Tied to Sky Lanterns

Every winter solstice for three years, Imperial Astronomer Xie Yun climbed to the roof of the Star-Gazing Pavilion and released a single pale-blue paper lantern carrying a weather forecast and a tiny inked joke.

He never expected anyone to write back.

Until one snowy evening, a messenger hawk with brass bells on its ankles landed neatly beside his brass astrolabe, carrying a folded note scented faintly of pine smoke and winter plum blossoms:

*Your snow prediction saved three supply carts at the Northern Pass. Also, your pun about the Big Dipper was terrible. Tell another one next month. — General Gu.*

Xie Yun stared at the bold, sweeping brushstrokes until his ears went warmer than the charcoal brazier beside his desk. He dipped his brush immediately and spent two hours carefully drawing a smiling constellation in the margins.`,

`Chapter 2 · Three Winters of Ink and Starlight

By the second winter, their letters had grown from brief notes into warm folded bundles tied with red silk cord.

General Gu wrote about frost glittering on mountain pines, about a stray hound who marched behind the cavalry, and about how the northern moon always seemed brighter whenever he remembered someone in the capital was mapping the exact same stars.

Xie Yun wrote about plum trees blooming beside the observatory pond, about ministers arguing over lucky calendar dates, and tucked dried jasmine petals inside every envelope so the cold border camp would smell faintly of spring.

“Have you ever met this General Gu?” his apprentice asked curiously one rainy afternoon.

Xie Yun touched the small wooden plum-blossom token hanging from his belt—a gift that had arrived with the autumn geese. “Not yet,” he smiled softly. “Only his handwriting, his terrible teasing, and his whole heart.”`,

`Chapter 3 · Snowfall on the Lantern Festival

On the fifteenth night of the first lunar month, soft snow drifted down over the capital’s grand canal while ten thousand golden lanterns mirrored themselves on the dark water.

Xie Yun stood beneath the carved stone Moon Gate holding two small clay flasks of warm plum wine, watching paper boats drift past the willow banks. His heart beat a little faster than usual; the border garrison had returned to the capital at dusk.

Footsteps crunched gently in the fresh snow behind him.

“Excuse me, Lord Astronomer,” spoke a deep, warm voice laced with laughter. “Your forecast promised clear skies tonight, yet my shoulders are entirely covered in snow.”

Xie Yun spun around. Standing beneath the glowing crimson lanterns was a tall man in a dark fur-lined cloak, snow dusting his ink-black hair, holding a familiar pale-blue paper lantern painted with a terribly drawn Big Dipper.`,

`Chapter 4 · Better Than the Stars

For three full seconds neither of them moved, while plum petals and soft snowflakes swirled gently between them like sparkling dust.

Then Xie Yun stepped forward, brushed a stray snowflake off General Gu’s shoulder, and pressed one warm clay flask of plum wine into his hands.

“My forecast never makes mistakes, General,” Xie Yun said softly, eyes crinkling like crescent moons. “Look up—it’s only snowing right here because the sky wanted to welcome you home.”

Gu Mingchuan laughed—a sound warmer than any palace hearth—and gently wrapped his own wide fur-lined scarf around Xie Yun’s neck before clinking their flasks together.

“Then let it snow all night,” he murmured, his gaze never once leaving Xie Yun’s smiling face. “I have three years of jokes to hear in person.”`,

`Chapter 5 · Two Cups on the Observatory Roof

That spring, the Star-Gazing Pavilion gained a second wooden chair beside the bronze telescope, and the old plum tree by the moon gate bloomed brighter than anyone in the capital could remember.

Whenever the evening bell rang across the willow canals, two silhouettes could be seen leaning side by side against the carved balustrade—one tracing constellations across the velvet night sky, the other quietly refilling both porcelain cups with sweet plum wine.

Some letters cross a thousand miles of mountain snow; the luckiest ones finally arrive right beside your hand.`],

// 29 · F6 Fantasy & Beasts · Bonus Multi-Chapter Novel
['The Star-Whale’s Post Office','🐋',
`Chapter 1 · Mail Call Above the Clouds

Higher than the tallest dragon peaks, swimming lazily through rivers of glowing stardust, glided the great luminous Star-Whale Lumi—and built snugly behind her glowing dorsal fin was the tiniest wooden post office in the Seven Skies.

Postmaster Mimi—a young wind-sprite with moss-green hair and oversized brass goggles—sorted glowing glass bottles each morning as Lumi sang deep, resonant notes that turned passing clouds into cotton candy.

Every bottle held a forgotten wish that had floated up from the world below: a baker hoping his sourdough would rise, a lonely cloud-fox looking for a friend, a little girl wondering whether her lost paper boat ever reached the sea.

“Ready to dive toward the Lantern Isles, Lumi?” Mimi called out, ringing the little brass ship’s bell.

The gigantic starry whale blinked one warm golden eye, flicked her shimmering translucent tail, and glided gracefully down through a waterfall of sparkling fireflies.`,

`Chapter 2 · The Paper Boat’s Voyage

Inside a sapphire glass bottle resting on the top shelf sat a carefully folded yellow paper boat with a tiny crayon drawing of a smiling moon on its sail.

*To whoever finds my boat,* the note inside read, *please tell the ocean I said hello!*

“Oh, this one definitely needs a proper reply,” Mimi declared, balancing on Lumi’s glowing brow as golden mist curled past her boots.

They soared past floating emerald islands where mushroom lanterns glowed beneath ancient banyan roots, and paused beside the Cloud-Sea Lighthouse where an elderly sea-dragon polished a spinning crystal lens.

The sea-dragon chuckled warmly when Mimi read the note aloud. He dipped one shimmering golden scale into a pool of starlight and gently sealed it inside the yellow paper boat alongside a tiny glowing pearl shell that sang like distant waves.`,

`Chapter 3 · Storm Over the Crystal Archipelago

Halfway back toward the valley town, dark thunderclouds rolled across the twilight sky. Gusts of sharp wind rattled the post office’s hanging brass lanterns and threatened to scatter a whole basket of fragile wish-bottles into the abyss.

“Hold tight, little mailbags!” Mimi gasped, catching two tumbling firefly jars just as lightning lit the towering cloud cliffs.

Beneath her feet, Lumi sang a long, resonant lullaby that shimmered outward in rings of warm aqua light. Instantly, hundreds of tiny luminous sky-minnows darted out from the misty reefs, swimming in swirling golden ribbons around the post office to shelter the wooden porch from the gale.

Even the storm clouds seemed to soften, trading fierce lightning for a gentle silver drizzle that smelled like blooming night-lotus.`,

`Chapter 4 · A Delivery at the Bedroom Window

When the rain cleared, stars blazed bright above a quiet hillside village.

Lumi hovered silently above the shingled rooftops, her starry belly casting a soft aurora across the sleeping gardens. Mimi floated gently down on a glowing dandelion-seed parachute, landing lightly on a third-floor windowsill beside a blue watering can.

She set the yellow paper boat gently on the sill—now accompanied by the glowing pearl shell and a neat postmark stamped in golden starlight ink: *Delivered with greetings from the Ocean & the Seven Skies.*

Inside the cozy room, a little girl stirred in her sleep, smiled as soft ocean music hummed faintly from the windowsill, and tucked her plush whale closer under her chin.`,

`Chapter 5 · Lanterns Along the Milky Way

Climbing back aboard the wooden porch behind Lumi’s shimmering fin, Mimi poured two giant mugs of warm honey-star cocoa—one tiny cup for herself, and a whole glowing barrel for the gentle sky-whale.

All across the endless indigo sky, thousands of tiny floating lanterns drifted upward from distant towns and forest clearings, carrying tomorrow’s quiet hopes into the starlight current.

Mimi adjusted her brass goggles, opened the brass ledger with a cheerful click, and waved toward the crescent moon. “Onward, Lumi! The night shift is just getting started!”`]
];

// Rich metadata for every built-in book (matching indices 0..29)
// floor: 0..7 corresponds to F1..F8 genre floors (Atrium is separate hub)
// shelf: 0..2 bookcase index on that floor
// world: visual atmosphere theme inside the Living Book Reader
//   ('cozy'|'horror'|'palace'|'transmigration'|'romance'|'fantasy'|'xianxia'|'wuxia')
const bookMeta = [
 {floor:1, shelf:1, world:'horror', tagline:'37 shy ghosts adopt one fearless little boy', spine:'#7c2432', accent:'#ffd27d', cn:'鬼爸爸'},
 {floor:2, shelf:1, world:'palace', tagline:'A mind-reading baby prince melts a stoic Emperor', spine:'#9b283f', accent:'#ffe099', cn:'小殿下心声'},
 {floor:0, shelf:0, world:'cozy', tagline:'A cottage-sized snow tiger raises a gentle cub', spine:'#2c5d87', accent:'#dff4ff', cn:'雪地虎崽'},
 {floor:0, shelf:2, world:'transmigration', tagline:'An eight-armed interstellar marshal learns to hug', spine:'#3d3678', accent:'#ffd580', cn:'八臂元帅'},
 {floor:0, shelf:1, world:'cozy', tagline:'One hundred city guards dote on one clever kid', spine:'#b35c24', accent:'#ffe39c', cn:'百位叔叔'},
 {floor:1, shelf:0, world:'horror', tagline:'A midnight phone call from an impossible hotel room', spine:'#3a2548', accent:'#9be8ff', cn:'零号房间'},
 {floor:1, shelf:2, world:'horror', tagline:'Three chimes at dusk bring a lost family home', spine:'#4e233b', accent:'#ffd18c', cn:'骨铃'},
 {floor:2, shelf:0, world:'palace', tagline:'A sleepy fifth prince secretly buys the whole river', spine:'#8e2c2c', accent:'#ffda7b', cn:'五皇子'},
 {floor:2, shelf:2, world:'palace', tagline:'A wrist-bound brush & political geese win the exam', spine:'#6c2f4f', accent:'#ffd7d7', cn:'墨与丝'},
 {floor:3, shelf:1, world:'transmigration', tagline:'99 transmigration fathers pick up one group call', spine:'#2a3c74', accent:'#8ef2ff', cn:'百世归途'},
 {floor:3, shelf:0, world:'cozy', tagline:'A villain system gives one tiny mission: grow basil', spine:'#2f684e', accent:'#c8ffb8', cn:'第二春'},
 {floor:3, shelf:2, world:'transmigration', tagline:'Seven left mittens chasing one boy across worlds', spine:'#543c7a', accent:'#ffcf94', cn:'明日包裹'},
 {floor:4, shelf:0, world:'romance', tagline:'Thirty-one rainy evenings at a Hangzhou umbrella shop', spine:'#365882', accent:'#ffcde3', cn:'最后一把伞'},
 {floor:4, shelf:1, world:'romance', tagline:'A tea-reading magistrate meets a blushing captain', spine:'#2d685c', accent:'#ffebb0', cn:'双人茗茶'},
 {floor:4, shelf:2, world:'romance', tagline:'Two astronomers court in observatory log margins', spine:'#293369', accent:'#ffe898', cn:'借来的星光'},
 {floor:5, shelf:0, world:'fantasy', tagline:'A gentle dragon hatchling saves a frosted pear orchard', spine:'#2f6b50', accent:'#ffd67d', cn:'龙崽托儿所'},
 {floor:5, shelf:1, world:'fantasy', tagline:'A silent river reveals the sweetest name of all', spine:'#255a73', accent:'#a6f4ff', cn:'名之河'},
 {floor:5, shelf:2, world:'fantasy', tagline:'A tiny moss king declares war on a watering can', spine:'#4a6b31', accent:'#ffe59c', cn:'苔藓国王'},
 // New Multi-Chapter Originals (18..29)
 {floor:6, shelf:0, world:'xianxia', tagline:'5 Chapters · Cooking hotpot on a legendary flying sword', spine:'#1d5d6b', accent:'#a3fff0', cn:'剑尊摸鱼日常'},
 {floor:6, shelf:1, world:'xianxia', tagline:'5 Chapters · A clumsy alchemist hatches a baby phoenix', spine:'#9c3d22', accent:'#ffdd85', cn:'丹炉孵凤凰'},
 {floor:6, shelf:2, world:'xianxia', tagline:'5 Chapters · Two rival disciples cross the cloud library', spine:'#2b4c7e', accent:'#c2f0ff', cn:'踏云玉简'},
 {floor:7, shelf:0, world:'wuxia', tagline:'5 Chapters · Three Jianghu masters duel over noodles', spine:'#26523b', accent:'#ffd98a', cn:'竹林客栈雨'},
 {floor:7, shelf:1, world:'wuxia', tagline:'5 Chapters · Sun Wukong crashes the Heavenly Peach Feast', spine:'#9e2c26', accent:'#ffe082', cn:'大圣蟠桃记'},
 {floor:7, shelf:2, world:'horror', tagline:'5 Chapters · Painted lantern creatures come alive at night', spine:'#7d2b45', accent:'#ffdda1', cn:'画灯狐仙'},
 {floor:0, shelf:1, world:'cozy', tagline:'5 Chapters · Five scary Demon Elders adopt a toddler', spine:'#7d2a3d', accent:'#ffe09c', cn:'魔教小团子'},
 {floor:1, shelf:0, world:'horror', tagline:'5 Chapters · An Infinite Flow archivist reads rules backward', spine:'#26234a', accent:'#8ae9ff', cn:'44号夜班车'},
 {floor:2, shelf:1, world:'palace', tagline:'5 Chapters · Winning the Imperial Court with midnight pastries', spine:'#a33344', accent:'#ffe49e', cn:'冷宫小厨房'},
 {floor:3, shelf:1, world:'transmigration', tagline:'5 Chapters · Speedrunning dramatic tropes with honesty', spine:'#304582', accent:'#94f6ff', cn:'007想休假'},
 {floor:4, shelf:2, world:'romance', tagline:'5 Chapters · Sky-lantern letters between astronomer & general', spine:'#5e2d5c', accent:'#ffd4e6', cn:'月门梅子酒'},
 {floor:5, shelf:0, world:'fantasy', tagline:'5 Chapters · Delivering bottled wishes atop a starry whale', spine:'#214475', accent:'#a6f3ff', cn:'星鲸邮局'}
];
