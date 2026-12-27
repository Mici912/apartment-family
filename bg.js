/* Bulgarian for Apartment family.
   Each line is "English||Bulgarian". {a} {b} {c}: a name or short word, {x} {y}: any text, {n} {m} {k}: a number.
   [a:той/тя] picks a form by the gender of the name in {a}; [h:...] by the gender of the character being played.
   {a+} is a family name in the plural (Петров -> Петрови); {x!} a floor after "from" (от последния етаж). */
(() => {
const NAMES = {};
`Mila Мила,Elena Елена,Nora Нора,Kalina Калина,Sofia София,Iris Ирис,Luna Луна,Maya Мая,Zara Зара,Alma Алма,Freya Фрея,Rosa Роса,Yuki Юки,Leila Лейла,Vera Вера,Ada Ада,Clara Клара,Tessa Теса,Nia Ния,Dora Дора,Ines Инес,Hana Хана,Ruby Руби,Eva Ева,Minji Минджи,Yuna Юна,Soyeon Сойон,Jiwon Джиуон,Sooah Суа,Eunji Ънджи,Hayun Хаюн,Nari Нари,Boram Борам,Dahye Дахе,Sora Сора,Mirae Мире,Sakura Сакура,Hina Хина,Aiko Айко,Emi Еми,Mei Мей,Haruka Харука,Naomi Наоми,Rin Рин,Akari Акари,Misaki Мисаки,Yui Юи,Kaori Каори,Lihua Лихуа,Xiaomei Сяомей,Jing Дзин,Fang Фан,Yulan Юлан,Lan Лан,Xia Ся,Ying Ин,Meiling Мейлин,Qing Цин,Yue Юе,Lili Лили,Giulia Джулия,Chiara Киара,Francesca Франческа,Martina Мартина,Alessia Алесия,Bianca Бианка,Lucia Лучия,Paola Паола,Silvia Силвия,Valentina Валентина,Gaia Гая,Serena Серена,Raya Рая,Desislava Десислава,Gergana Гергана,Yana Яна,Viktoria Виктория,Nevena Невена,Petya Петя,Radost Радост,Anna Анна,Olga Олга,Natasha Наташа,Svetlana Светлана,Irina Ирина,Tatiana Татяна,Ekaterina Екатерина,Daria Даря,Polina Полина,Ksenia Ксения,Larisa Лариса,Nadia Надя,Emma Ема,Olivia Оливия,Ava Ава,Madison Мадисън,Chloe Клои,Emily Емили,Harper Харпър,Zoe Зоуи,Abigail Абигейл,Megan Меган,Jasmine Жасмин,Audrey Одри,Carmen Кармен,Lola Лола,Marta Марта,Pilar Пилар,Ana Ана,Isabel Исабел,Alba Алба,Paula Паула,Triana Триана,Nuria Нурия,Blanca Бланка,Rocio Росио,Nour Нур,Salma Салма,Yasmin Ясмин,Mariam Мариам,Farida Фарида,Habiba Хабиба,Aya Ая,Laila Лайла,Amira Амира,Dina Дина,Heba Хеба,Rania Рания,Thandi Танди,Lerato Лерато,Naledi Наледи,Zanele Занеле,Nomsa Номса,Anika Аника,Palesa Палеса,Lindiwe Линдиве,Ayanda Аянда,Marlize Марлизе,Busi Буси,Refilwe Рефилве,Amina Амина,Lina Лина,Yasmine Ясмине,Meriem Мерием,Sarah Сара,Kahina Кахина,Nadjet Наджет,Imane Имане,Fatima Фатима,Djamila Джамила,Houria Хурия,Selma Селма,Khadija Хадиджа,Zineb Зинеб,Ghita Гита,Hind Хинд,Samira Самира,Latifa Латифа,Oumaima Умайма,Nawal Навал,Rajae Ражае,Kenza Кенза,Soukaina Сукайна,Asmae Асмае`.split(',').forEach(p => { const [e, b] = p.split(' '); NAMES[e] = b; });
const FEM = new Set(Object.entries(NAMES).flat());
`Viktor Виктор,Boris Борис,Leo Лео,Ivo Иво,Hugo Хуго,Omar Омар,Felix Феликс,Theo Тео,Emil Емил,Kai Кай,Milo Мило,Arlo Арло,Mateo Матео,Simeon Симеон,Ravi Рави,Jonas Йонас,Niko Нико,Otto Ото,Samir Самир,Luca Лука,Anton Антон,Dario Дарио,Eli Ели,Finn Фин,Minjun Минджун,Jihoon Джихун,Seojun Соджун,Hyunwoo Хюну,Dojin Доджин,Taeyang Теян,Jaewon Джеуон,Siwoo Сиу,Donghyun Донгхюн,Joon Джун,Woojin Уджин,Sungmin Сънгмин,Haruto Харуто,Ren Рен,Sota Сота,Yuto Юто,Takumi Такуми,Kenji Кенджи,Hiroshi Хироши,Daiki Дайки,Riku Рику,Akira Акира,Kaito Кайто,Shun Шун,Wei Уей,Jun Дзюн,Hao Хао,Ming Мин,Lei Лей,Feng Фън,Bo Бо,Tao Тао,Jian Дзиен,Peng Пън,Qiang Цян,Shan Шан,Marco Марко,Giovanni Джовани,Lorenzo Лоренцо,Paolo Паоло,Stefano Стефано,Enzo Енцо,Pietro Пиетро,Salvatore Салваторе,Davide Давиде,Giorgio Джорджо,Fabio Фабио,Renato Ренато,Georgi Георги,Dimitar Димитър,Nikolay Николай,Stoyan Стоян,Kaloyan Калоян,Vasil Васил,Plamen Пламен,Martin Мартин,Ivan Иван,Dmitri Дмитрий,Sergei Сергей,Alexei Алексей,Mikhail Михаил,Pavel Павел,Oleg Олег,Yuri Юрий,Andrei Андрей,Nikita Никита,Maxim Максим,Igor Игор,Liam Лиам,Noah Ноа,Ethan Итън,Mason Мейсън,Logan Логан,Jackson Джаксън,Aiden Ейдън,Tyler Тайлър,Jordan Джордан,Caleb Кейлъб,Wyatt Уайът,Marcus Маркъс,Pablo Пабло,Javier Хавиер,Diego Диего,Alvaro Алваро,Sergio Серхио,Carlos Карлос,Miguel Мигел,Rafael Рафаел,Adrian Адриан,Hector Ектор,Manuel Мануел,Iker Икер,Ahmed Ахмед,Youssef Юсеф,Karim Карим,Tarek Тарек,Hassan Хасан,Mostafa Мостафа,Khaled Халед,Amr Амр,Sherif Шериф,Adel Адел,Ziad Зиад,Hany Хани,Sipho Сипхо,Thabo Табо,Kagiso Кагисо,Bongani Бонгани,Themba Темба,Pieter Питер,Johan Йохан,Mandla Мандла,Lwazi Лвази,Ruan Руан,Tebogo Тебого,Andile Андиле,Yacine Ясин,Sofiane Софиан,Riad Риад,Mehdi Мехди,Nabil Набил,Walid Уалид,Bilal Билал,Amine Амин,Rachid Рашид,Farid Фарид,Djamel Джамел,Idir Идир,Anas Анас,Hamza Хамза,Ayoub Аюб,Reda Реда,Othman Отман,Ismail Исмаил,Younes Юнес,Zakaria Закария,Driss Дрис,Tarik Тарик,Jamal Джамал,Adil Адил`.split(',').forEach(p => { const [e, b] = p.split(' '); NAMES[e] = b; });
const MAL = new Set(Object.entries(NAMES).flat().filter(n => !FEM.has(n)));
`Petrov Петров,Harlow Харлоу,Moreau Моро,Lindqvist Линдквист,Okafor Окафор,Tanaka Танака,Rossi Роси,Novak Новак,Alvarez Алварес,Brandt Брант,Kaya Кая,Dimitrov Димитров,Sinclair Синклер,Mendes Мендес,Haddad Хадад,Winters Уинтърс,Kim Ким,Lee Лий,Park Пак,Choi Чой,Jung Джънг,Kang Канг,Yoon Юн,Han Хан,Nam Нам,Seo Со,Sato Сато,Suzuki Сузуки,Takahashi Такахаши,Yamamoto Ямамото,Nakamura Накамура,Kobayashi Кобаяши,Ito Ито,Mori Мори,Fujita Фуджита,Wang Уан,Zhang Джан,Chen Чън,Liu Лиу,Yang Ян,Huang Хуан,Zhao Джао,Zhou Джоу,Xu Сю,Gao Гао,Bianchi Бианки,Romano Романо,Conti Конти,Ricci Ричи,Marino Марино,Greco Греко,Lombardi Ломбарди,Moretti Морети,Esposito Еспозито,Ivanov Иванов,Georgiev Георгиев,Stoyanov Стоянов,Nikolov Николов,Todorov Тодоров,Iliev Илиев,Hristov Христов,Angelov Ангелов,Smirnov Смирнов,Volkov Волков,Sokolov Соколов,Popov Попов,Lebedev Лебедев,Morozov Морозов,Novikov Новиков,Orlov Орлов,Pavlov Павлов,Johnson Джонсън,Miller Милър,Davis Дейвис,Wilson Уилсън,Anderson Андерсън,Thompson Томпсън,Garcia Гарсия,Walker Уокър,Carter Картър,Brooks Брукс,Fernandez Фернандес,Lopez Лопес,Sanchez Санчес,Perez Перес,Gomez Гомес,Ruiz Руис,Moreno Морено,Torres Торес,Navarro Наваро,Ortega Ортега,Mansour Мансур,Fahmy Фахми,Saleh Салех,Farouk Фарук,Nasser Насер,Zaki Заки,Sabry Сабри,Ghali Гали,Helmy Хелми,Naguib Нагиб,Nkosi Нкоси,Dlamini Дламини,Mokoena Мокоена,Khumalo Кумало,Naidoo Найду,Botha Бота,Pillay Пилай,Mthembu Мтембу,Jacobs Джейкъбс,Molefe Молефе,Benali Бенали,Hamidi Хамиди,Mansouri Мансури,Belkacem Белкасем,Saidi Саиди,Zerrouki Зеруки,Brahimi Брахими,Touati Туати,Meziane Мезиан,Alaoui Алауи,Bennani Бенани,Idrissi Идриси,Tazi Тази,Berrada Берада,Chraibi Шрайби,Fassi Фаси,Lahlou Лахлу,Ziani Зиани,Naciri Насири`.split(',').forEach(p => { const [e, b] = p.split(' '); NAMES[e] = b; });
/* Petrova, Ivanova: the English form of a woman's family name */
for (const [e, b] of Object.entries(NAMES)) if (/[a-z](ov|ev)$/.test(e)) NAMES[e + 'a'] = b + 'а';
const BACK = Object.fromEntries(Object.entries(NAMES).map(([e, b]) => [b, e]));

const TEXT = String.raw`
Spring||Пролет
Summer||Лято
Autumn||Есен
Winter||Зима
Next year||Догодина
Home||Дом
Work||Работа
Love||Любов
Family||Близки
Album||Албум
Coins||Монети
Energy||Енергия
Mood||Настроение
Charm||Чар
Mind||Ум
Body||Тяло
Craft||Сръчност
Charming||Чар
Bright||Схватливост
Sporty||Спортен дух
Handy||Златни ръце
Romantic||Романтика
Cheerful||Веселост
Thrifty||Пестеливост
Lucky||Късмет
Charm grows faster||Чарът расте по-бързо
Mind grows faster||Умът расте по-бързо
Body grows faster||Тялото заяква по-бързо
Craft grows faster||Сръчността расте по-бързо
Better at romance||По-успешни любовни опити
Mood stays up||Настроението не пада лесно
Smaller bills||По-малки сметки
Luck leans your way||Късметът е на твоя страна
kind words||милите думи
jokes||шегите
gifts||подаръците
good food||хубавата храна
adventure||приключенията
music and art||музиката и изкуството
closeness||близостта
deep talks||дългите разговори
Dreamer||Мечтател
Bookworm||Книжен плъх
Athlete||Спортист
Joker||Шегаджия
Gourmet||Чревоугодник
Artist||Артистична душа
Explorer||Изследовател
Homebody||Домошар
Classic||Класик
The corner café||Кафенето на ъгъла
The library||Библиотеката
The park||Паркът
A live gig||Концерт на живо
Chat||Бъбрене
Tell a joke||Разкажи виц
Ask big questions||Големите въпроси
Share a pastry||Сподели кифла
Give a compliment||Направи комплимент
Flirt||Флирт
Bring flowers||Подари цветя
Write a love letter||Напиши любовно писмо
Play a serenade||Изпей серенада
Hold hands||Хванете се за ръце
Slow dance||Бавен танц
Kiss||Целувка
Cosy night in||Уютна нощ вкъщи
Coffee date||Среща на кафе
Picnic in the park||Пикник в парка
Cinema night||Вечер на кино
Stargazing||Под звездите
Cook them dinner||Приготви вечеря
Museum afternoon||Следобед в музея
Weekend by the sea||Уикенд на море
You talk until the street lamps come on.||Говорите, докато светнат уличните лампи.
The talk stalls at the weather.||Разговорът засяда на темата за времето.
{a} laughs so hard they snort.||{a} се смее толкова силно, че чак грухти.
{a} blinks. You explain the joke. It gets worse.||{a} мига неразбиращо. Обясняваш вица. Става по-зле.
You both agree that the moon is underrated.||И двамата сте съгласни, че Луната е подценена.
{a} was hoping for an easier evening.||{a} се надяваше на по-лека вечер.
The last bite goes to {a}. That counts for a lot.||Последната хапка е за {a}. Това значи много.
Wrong filling. {a} is polite about it.||Грешен пълнеж. {a} се усмихва учтиво.
{a} turns pink and forgets the sentence.||{a} се изчервява и забравя какво е искал[a:/а] да каже.
It comes out sounding like a job review.||Прозвуча като служебна характеристика.
{a} flirts back. Your ears are hot.||{a} флиртува в отговор. Ушите ти горят.
{a} missed it completely.||{a} изобщо не разбра.
{a} puts them in the best vase in the house.||{a} ги слага в най-хубавата ваза вкъщи.
{a} sneezes nine times. Pollen.||{a} кихва девет пъти. Полени.
{a} keeps it folded in a coat pocket for weeks.||{a} го носи сгънато в джоба си със седмици.
The rain got to the ink first.||Дъждът стигна до мастилото пръв.
The whole building opens its windows to listen.||Цялата сграда отваря прозорците, за да слуша.
A neighbour asks you to stop. So does {a}.||Един съсед те моли да спреш. И {a} също.
Neither of you lets go at the crossing.||Никой не пуска ръката на другия на светофара.
Bad timing: {a} was carrying soup.||Лош момент: {a} носеше супа.
One song turns into six.||Една песен става шест.
You step on both of {a}'s feet.||Настъпваш {a} и по двата крака.
The street goes quiet for a second.||За секунда улицата утихва.
You bump noses. {a} giggles and says maybe later.||Чукате си носовете. {a} се киска и казва „може би после“.
You close the curtains, put the phones away and turn out the light.||Дърпате пердетата, прибирате телефоните и гасите лампата.
{a} is asleep before you find the light switch.||{a} заспива, преди да намериш ключа за лампата.
Two coffees, one cake, three hours.||Две кафета, една торта, три часа.
Loud table, cold coffee. You both leave early.||Шумна маса, студено кафе. Тръгвате си рано.
You share a blanket and one very bold squirrel.||Делите едно одеяло и една много нахална катеричка.
Ants. So many ants.||Мравки. Толкова много мравки.
You whisper through the credits.||Шепнете си чак до края на надписите.
{a} falls asleep before the first twist.||{a} заспива още преди първата изненада.
{a} names a star after you. It may be a plane.||{a} кръщава звезда на теб. Може и да е самолет.
Clouds. Just clouds.||Облаци. Само облаци.
{a} asks for the recipe, then for a second plate.||{a} иска рецептата, а после и втора чиния.
The smoke alarm sings backing vocals.||Алармата за дим пее втори глас.
You invent life stories for all the statues.||Измисляте биографии на всички статуи.
{a} has very sore feet.||{a} много го болят краката.
You come home with sand in everything and no regrets.||Прибирате се с пясък навсякъде и без капка съжаление.
It rains for two days, but at least you had cards.||Вали два дни, но поне имахте карти.
{a} loves {x}.||{a} обича {x}.
{a} does not care for {x}.||{a} не си пада по {x}.
Affection +{n}.||Обич +{n}.
{x} (+{n})||{x} (+{n})
{x} (-{n})||{x} (-{n})
Café||Кафене
Flower shop||Цветарница
Carpentry||Дърводелство
School||Училище
Hospital||Болница
Fire station||Пожарна
Football club||Футболен клуб
Music||Музика
City office||Общината
Game studio||Студио за игри
Space agency||Космическа агенция
Dishwasher||Мияч на чинии
Barista||Бариста
Baker||Пекар
Head chef||Главен готвач
Restaurateur||Ресторантьор
Helper||Помощник
Florist||Цветар
Wedding florist||Сватбен цветар
Shop owner||Собственик на магазин
Flower empire||Цветна империя
Apprentice||Чирак
Joiner||Дърводелец
Cabinet maker||Мебелист
Site lead||Технически ръководител
Architect||Архитект
Assistant||Асистент
Teacher||Учител
Senior teacher||Старши учител
Head teacher||Директор на училище
Minister of ideas||Министър на идеите
Porter||Санитар
Nurse||Медицинска сестра
Doctor||Лекар
Surgeon||Хирург
Chief of medicine||Главен лекар
Cadet||Кадет
Firefighter||Пожарникар
Crew leader||Командир на екип
Captain||Капитан
Fire chief||Началник на пожарната
Ball kid||Подавач на топки
Bench player||Резерва
Striker||Нападател
Coach of legends||Треньор на легенди
Busker||Уличен музикант
Bar singer||Певец в бар
Recording artist||Изпълнител с албум
Headliner||Звезда на фестивала
Icon||Икона
Intern||Стажант
Clerk||Служител
Manager||Мениджър
Director||Директор
Mayor||Кмет
Tester||Тестер
Developer||Програмист
Lead developer||Водещ програмист
Studio head||Шеф на студио
Industry legend||Легенда в бранша
Cleaner||Чистач
Technician||Техник
Engineer||Инженер
Astronaut||Астронавт
Mission director||Директор на мисията
Kitchen||Кухня
Bookshelf||Библиотека
Sofa||Диван
Mirror||Огледало
Running shoes||Маратонки
Television||Телевизор
Patterned rug||Шарен килим
Cat||Котка
Dog||Куче
Big plant||Голямо цвете
Aquarium||Аквариум
Piano||Пиано
Computer||Компютър
Wardrobe||Гардероб
Easel||Статив
Treadmill||Бягаща пътека
Workbench||Работен тезгях
Telescope||Телескоп
Hot tub||Джакузи
Cook something new||Сготви нещо ново
Read a good book||Прочети хубава книга
Take a nap||Подремни си
Practise small talk||Упражни се в разговори
Go for a run||Излез да потичаш
Watch a series||Гледай сериал
Cuddle the cat||Гушни котката
Walk the dog||Разходи кучето
Water the plant||Полей цветето
Watch the fish||Погледай рибките
Play the piano||Посвири на пиано
Build a small game||Направи малка игра
Try on outfits||Пробвай дрехи
Paint a portrait||Нарисувай портрет
Train hard||Тренирай здраво
Build a chair||Направи стол
Study the sky||Изучавай небето
Soak in the tub||Кисни в джакузито
Camping weekend||Уикенд на палатка
Seaside week||Седмица на море
Ski holiday||Ски ваканция
Big city break||Пътуване до големия град
Desert caravan||Керван в пустинята
Northern lights||Северното сияние
Moon hotel||Хотел на Луната
Easter||Великден
Midsummer||Еньовден
Halloween||Хелоуин
Christmas||Коледа
Painted eggs, a long table and too much bread.||Шарени яйца, дълга маса и твърде много козунак.
Paint eggs together||Боядисайте яйца заедно
Host a big lunch||Направи голям обяд
Egg hunt in the courtyard||Чукане с яйца на двора
The street is closed for music until morning.||Улицата е затворена за музика до сутринта.
Dance around the bonfire||Танцувайте около огъня
Grill on the roof||Скара на покрива
Sing at the street party||Пей на уличното веселие
Pumpkins on every windowsill.||Тикви на всеки перваз.
Carve pumpkins||Издълбайте тикви
Throw a costume party||Направи костюмирано парти
Tell ghost stories||Разказвайте страшни истории
Snow on the sills and a tree by the sofa.||Сняг по первазите и елха до дивана.
Decorate the tree||Украсете елхата
Give everyone presents||Подаръци за всички
Sing carols in the stairwell||Коледувайте по стълбището
{a} at home||{a} вкъщи
Celebrate Easter||Празнувай Великден
Celebrate Midsummer||Празнувай Еньовден
Celebrate Halloween||Празнувай Хелоуин
Celebrate Christmas||Празнувай Коледа
By the end of the day everyone smells of vinegar and chocolate.||До вечерта всички миришат на оцет и козунак.
The sun forgets to set, and nobody minds.||Слънцето забравя да залезе и никой не възразява.
A small ghost asks for a second helping.||Едно малко призраче иска допълнително.
Outside it snows. Inside, nobody wants to leave the table.||Навън вали сняг. Вътре никой не иска да стане от масата.
Celebrated {a}: {x}.||Празник, {a}: {x}.
City hall||Гражданско
Rooftop garden||Градина на покрива
Beach at sunset||Плаж по залез
Old castle||Стар замък
{x} ({n})||{x} ({n})
First payday||Първа заплата
Get a job||Намери работа
A bit of a spark||Малка искра
Start dating someone||Започни връзка
First kiss||Първа целувка
Kiss someone||Целуни някого
Just married||Младоженци
Have a wedding||Вдигни сватба
Three pairs of shoes||Три чифта обувки
Welcome a child||Посрещни дете
Full stairwell||Пълно стълбище
Raise four children in one generation||Отгледай четири деца в едно поколение
Top of the ladder||На върха
Reach level 5 in a career||Стигни ниво 5 в кариерата
Mastery||Майсторство
Bring a skill to 10||Вдигни умение до 10
Mattress money||Пари под дюшека
Hold 5,000 coins||Събери 5000 монети
Homemaker||Домакин за пример
Own eight pieces of furniture||Имай осем мебели
Full house||Пълна къща
Have seven people at home||Нека вкъщи живеят седем души
All year round||През цялата година
Celebrate all four holidays||Отпразнувай и четирите празника
Fridge magnets||Магнитчета за хладилника
Visit three destinations||Посети три места
One small step||Една малка крачка
Stay at the Moon hotel||Преспи в хотела на Луната
Golden years||Златни години
Reach age 65 while married||Стигни 65 години в брак
Chosen family||Избрано семейство
Adopt a child||Осинови дете
Second generation||Второ поколение
Pass the apartment on once||Предай апартамента веднъж
Third generation||Трето поколение
Reach generation 3||Стигни трето поколение
A dynasty||Династия
Reach generation 5||Стигни пето поколение
Fully furnished||Напълно обзаведен дом
Own every piece of furniture||Имай всички мебели
{x} (+{n})||{x} (+{n})
Milestone: {x} (+{n})||Постижение: {x} (+{n})
Milestone: {x}.||Постижение: {x}.
{n} of {m} milestones||{n} от {m} постижения
Dark brown||Тъмнокафяви
Brown||Кафяви
Amber||Кехлибарени
Hazel||Лешникови
Green||Зелени
Grey||Сиви
Blue||Сини
{x} eyes||{x} очи
Middle floor||Среден етаж
Top floor||Последен етаж
Ground floor||Партер
You now play the {a} family||Сега играеш със семейство {a+}
{n} year at home without you||{n} година вкъщи без теб
{n} years at home without you||{n} години вкъщи без теб
A quiet time. Everyone is a little older and glad to see you.||Спокойно време. Всички са малко по-големи и ти се радват.
{n}: {z}||{n}: {z}
The {a} family||Семейство {a+}
{a} moved out.||{a} се изнесе.
{a} moved out||{a} се изнесе
{a} moved in.||{a} се нанесе.
{a} and {b} are a couple.||{a} и {b} вече са двойка.
{a} married {b}.||{a} и {b} се ожениха.
{a} married {b} at the {x}.||{a} и {b} се ожениха. Място: {x}.
{a} married {b} and moved out.||{a} и {b} се ожениха и се изнесоха.
{a}, a relative, moved in to raise the children.||{a}, [a:роднина/роднина], се нанесе, за да отгледа децата.
{a}, a relative, moved in.||{a}, роднина, се нанесе.
No energy left this year. Tap Next year.||Няма повече енергия за тази година. Натисни „Догодина“.
Not enough coins||Няма достатъчно монети
You talk until closing time. {a} writes a number on your hand.||Говорите чак до затваряне. {a} пише номера си на ръката ти.
{a} says yes before you finish asking.||{a} казва „да“, преди да си довърши[h:л/ла] въпроса.
{a} needs a little more time.||{a} има нужда от още малко време.
{a} and {b} divorced.||{a} и {b} се разведоха.
{a} and {b} broke up.||{a} и {b} се разделиха.
{a} proposed to {b}. The answer was yes.||{a} предложи брак на {b}. Отговорът беше „да“.
“Yes!”||„Да!“
You had a speech. You forget all of it. {a} says yes anyway, twice.||Имаше подготвена реч. Забравяш я цялата. {a} все пак казва „да“, и то два пъти.
“Not yet”||„Още не“
{a} squeezes your hand and asks for time. You keep the ring.||{a} стиска ръката ти и моли за време. Пазиш пръстена.
{a} and {b} are expecting.||{a} и {b} чакат бебе.
Lights out||Лампите гаснат
A kiss, a giggle, and the candles burn low.||Целувка, кикот и свещите догарят.
A kiss, a giggle, and the candles burn low. No baby this time, but you wake up tangled in the same blanket.||Целувка, кикот и свещите догарят. Този път няма бебе, но се събуждате омотани в едно одеяло.
A baby is coming||Идва бебе
The two of you sit on the floor with a paint chart and argue happily about yellow. The baby arrives next year.||Седите на пода с мостри на боя и весело спорите за жълтото. Бебето идва догодина.
{a} settles in, warm and sleepy. For a while the whole world is just the two of you.||{a} се сгушва, топ[a:ъл и сънен/ла и сънена]. За малко целият свят сте само вие двамата.
{a} finishes the bottle, burps like a sailor and falls asleep on your shoulder.||{a} изпива шишето, оригва се като моряк и заспива на рамото ти.
{a} hugs back, hard.||{a} те прегръща силно.
{a} grabs your finger and falls asleep in your arms.||{a} хваща пръста ти и заспива в ръцете ти.
{a} wins. You let it happen. Mostly.||{a} печели. Ти позволи. До голяма степен.
Fractions are defeated at the kitchen table.||Дробите са победени на кухненската маса.
Flour everywhere. The cake is excellent.||Брашно навсякъде. Тортата е отлична.
You make up a song about the lift.||Измисляте песен за асансьора.
You talk for a long time. Something settles.||Говорите дълго. Нещо си идва на мястото.
{a} tells you how this place looked years ago.||{a} ти разказва как е изглеждало тук преди години.
{a} gets better at {x}.||{a} напредва. Умение: {x}.
A quiet moment||Тих миг
Bottle time||Време за шише
The savings were shared between {n} children.||Спестяванията бяха разделени между {n} деца.
{a} takes over the apartment from {b}.||{a} поема апартамента от {b}.
{a} gets married||{a} вдига сватба
You cry through the whole ceremony and blame the flowers. {a} and {b} move into a place across the river.||Плачеш през цялата церемония и обвиняваш цветята. {a} и {b} се нанасят в жилище отвъд реката.
{a} passed away at {n}.||{a} почина на {n} години.
{a} learned to walk. Nothing is safe now.||{a} проходи. Вече нищо не е в безопасност.
{a} and {b} had a child, {c}.||На {a} и {b} се роди дете: {c}.
{a} and {b} adopted {c}.||{a} и {b} осиновиха {c}.
You hear that {a} moved to another town.||Чуваш, че {a} се е преместил[a:/а] в друг град.
{n}: earned {m}, bills {k}||{n}: приходи {m}, сметки {k}
Everyone did all they could. One quiet morning, with the family around the bed, {a} slips away.||Всички направиха каквото можаха. В една тиха утрин, със семейството около леглото, {a} си отива.
{a} was seriously ill and recovered.||{a} боледува тежко, но оздравя.
A leak from upstairs||Теч от горния етаж
Water drips into your soup.||Капе вода в супата ти.
Call a plumber (60)||Извикай водопроводчик (60)
Fixed in ten minutes. The soup is a loss.||Поправено за десет минути. Супата е загубена.
Fix it yourself||Поправи го сам[h:/а]
You fix it with tape and pride.||Поправяш го с тиксо и гордост.
You make it worse. The real plumber costs more now.||Става по-зле. Истинският водопроводчик вече е по-скъп.
Overtime||Извънреден труд
Your boss needs one more pair of hands this weekend.||На шефа ти трябват още две ръце този уикенд.
Say yes||Съгласи се
+70 coins, and the boss remembers your name.||+70 монети, а шефът запомни името ти.
Rest instead||Почини си
You sleep until noon. Magnificent.||Спиш до обяд. Великолепно.
A parcel for a neighbour||Пратка за съсед
It has been in your hallway for a week, and it hums.||Стои в коридора ти от седмица и бръмчи.
Take it over||Занеси я
It was a waffle iron. You are paid in waffles and 30 coins.||Беше гофретник. Плащат ти с гофрети и 30 монети.
Open it||Отвори я
It was a waffle iron. Now the neighbour glares at you.||Беше гофретник. Сега съседът те гледа накриво.
A lottery ticket||Лотариен билет
There is a ticket on the pavement, face down.||На тротоара има билет, обърнат с лицето надолу.
Scratch it||Изтрий го
You win! You buy the whole staircase ice cream.||Печелиш! Черпиш целия вход със сладолед.
Nothing. Still, a good ten seconds.||Нищо. Все пак бяха хубави десет секунди.
Leave it||Остави го
Someone else picks it up, grinning.||Някой друг го вдига, ухилен до уши.
Power cut||Токът спря
The whole street goes dark.||Цялата улица потъва в мрак.
Candles and cards||Свещи и карти
Best evening in months.||Най-хубавата вечер от месеци.
Go to bed early||Легни си рано
You wake up rested, with all the lights on.||Събуждаш се отпочинал[h:/а], а всички лампи светят.
Valentine’s surprise||Изненада за Свети Валентин
{a} has hidden notes all over the apartment.||{a} е скрил[a:/а] бележки из целия апартамент.
Follow the trail||Тръгни по следите
The last note is in the oven. So is dinner.||Последната бележка е във фурната. Вечерята също.
Hide your own notes||Скрий и ти бележки
You find each other at the last clue.||Намирате се при последната следа.
The dishes argument||Спорът за чиниите
{a} says it is your turn. You are certain it is not.||{a} твърди, че е твой ред. Ти си сигур[h:ен/на], че не е.
Wash up and apologise||Измий ги и се извини
They dry. Peace returns.||Подсушавате заедно. Мирът се връща.
Stand your ground||Не отстъпвай
You win. The sofa is cold.||Печелиш. Диванът е студен.
Make it a race||Направете състезание
You both end up soaked and laughing.||И двамата сте мокри до кости и се смеете.
Two plates broken. Worth it.||Две счупени чинии. Струваше си.
A blind date||Среща на сляпо
Your friend swears you two will get along.||Твой приятел се кълне, че ще си допаднете.
Go||Отиди
Your friend was right. You swap numbers with {a}.||Приятелят ти беше прав. С {a} си разменяте номерата.
Stay in||Остани вкъщи
You, a blanket and a documentary about eels.||Ти, едно одеяло и филм за змиорките.
A letter under the door||Писмо под вратата
{a} has written to say they think about you.||{a} ти пише, че мисли за теб.
Write back warmly||Отговори топло
You read it four times before bed.||Препрочиташ го четири пъти преди сън.
Reply kindly, as a friend||Отговори мило, като приятел
{a} understands.||{a} разбира.
An old flame||Стара любов
You run into {a} at the bakery. Same laugh.||Срещаш {a} в пекарната. Същият смях.
Catch up over coffee||Наваксайте на кафе
Some things are easier now.||Някои неща вече са по-лесни.
Wave and walk on||Помахай и отмини
You buy yourself the bigger pastry.||Купуваш си по-голямата баничка.
A call from school||Обаждане от училище
{a} has let the class hamster go free.||{a} е пуснал[a:/а] хамстера на класа на свобода.
Hold a rescue mission||Спасителна мисия
The hamster is found in the piano. {a} is a hero.||Хамстерът е открит в пианото. {a} е герой.
Have a serious talk||Поговорете сериозно
{a} writes the hamster an apology.||{a} пише на хамстера извинение.
School talent show||Училищен конкурс за таланти
{a} wants to sign up, but is nervous.||{a} иска да се запише, но се притеснява.
Practise together||Упражнявайте се заедно
{a} brings the house down.||{a} взривява залата.
{a} forgets a line, bows, and gets the biggest cheer.||{a} забравя реплика, покланя се и получава най-бурните аплодисменти.
Let them decide||Остави детето да реши
{a} runs the lights instead and loves it.||{a} управлява осветлението и е във възторг.
Can we keep it?||Може ли да го задържим?
{a} is holding something small and muddy.||{a} държи нещо малко и кално.
Yes||Да
No||Не
You now have a dog.||Вече имате куче.
You now have a cat.||Вече имате котка.
It is a turtle. It lives in the bath for a month, then with the vet.||Това е костенурка. Живее месец във ваната, после при ветеринаря.
The door closes loudly.||Вратата се затръшва силно.
A sure thing||Сигурна работа
A cousin of a friend is opening a jam bar and wants 200 coins.||Братовчед на приятел отваря бар за сладко и иска 200 монети.
Invest 200||Вложи 200
Jam is huge this year. You get it back with extra.||Сладкото е хит тази година. Връщаш си парите с печалба.
Nobody wanted a jam bar.||Никой не искаше бар за сладко.
Politely decline||Откажи учтиво
You take a free jar.||Взимаш си безплатно бурканче.
The building party||Купонът на входа
All floors are invited to the courtyard.||Всички етажи са поканени на двора.
Bring a cake (20)||Занеси торта (20)
It is gone in four minutes.||Изчезва за четири минути.
Run the music||Пускай музиката
Even the lady from the ground floor dances.||Дори лелята от партера танцува.
Complain about noise||Оплачи се от шума
You are now a legend, but not a good one.||Вече си легенда, но не от добрите.
Down with the flu||Повален от грип
Your nose has resigned.||Носът ти подаде оставка.
Soup and bed||Супа и легло
Two quiet weeks. You feel new.||Две тихи седмици. Чувстваш се като нов[h:/а].
Push through||Не се предавай
A long, sneezy year.||Дълга година с много кихане.
A rival at work||Съперник в работата
Someone is taking credit for your ideas.||Някой си присвоява идеите ти.
Speak up||Кажи го на глас
The room goes quiet, then nods.||Стаята утихва, после всички кимат.
It comes out as a squeak.||Излиза само писукане.
Outwork them||Работи повече от тях
Your results speak for you.||Резултатите говорят вместо теб.
Befriend them||Сприятелете се
They were just scared of the boss. Now you share lunch.||Просто се страхуваше от шефа. Сега обядвате заедно.
The old photo box||Старата кутия със снимки
{a} finds a box of photos on top of the cupboard.||{a} намира кутия със снимки върху шкафа.
Look through them all||Разгледайте ги всички
You did not know half of these stories.||Половината от тези истории изобщо не ги знаеше.
Hang one on the wall||Окачи една на стената
It fits perfectly by the window.||Стои чудесно до прозореца.
A cello in the rubbish||Чело до кофите
It is missing one string.||Липсва му една струна.
Repair it||Поправи го
Restored and sold for 90 coins.||Поправено и продадено за 90 монети.
Learn to play it||Научи се да свириш
Three strings are plenty.||Три струни са напълно достатъчни.
City half marathon||Градски полумаратон
Posters are up all over the street.||По цялата улица има плакати.
Run it||Участвай
You win your age group! +200.||Печелиш в своята възрастова група! +200.
You finish 412th and proud.||Завършваш 412-и[h:/] и си горд[h:/а].
Hand out water||Раздавай вода
You get more smiles than the winner.||Получаваш повече усмивки от победителя.
Sunday visit||Неделно гостуване
{a} turns up with a bag of laundry and good news.||{a} се появява с торба пране и добри новини.
Cook their favourite||Сготви любимото ястие
{a} takes home three boxes of leftovers.||{a} си тръгва с три кутии храна.
Slip them 80 coins||Пъхни 80 монети
{a} pretends to refuse.||{a} се прави, че отказва.
Continue||Напред
{a} has heard about {b}||{a} е научил[a:/а] за {b}
The kettle boils. Nobody moves.||Чайникът ври. Никой не помръдва.
Tell the truth and apologise||Кажи истината и се извини
It takes a long night, but {a} stays.||Нощта е дълга, но {a} остава.
Deny everything||Отричай всичко
{a} decides to believe you.||{a} решава да ти повярва.
{a} does not believe a word.||{a} не вярва на нито една дума.
Leave {a} for {b}||Напусни {a} заради {b}
You pack a bag for {a}. The hallway is very quiet.||Събираш багажа на {a}. В коридора е много тихо.
We need to talk||Трябва да поговорим
{a} feels like a flatmate, not a partner.||{a} се чувства като съквартирант, а не като любим човек.
Promise more time together||Обещай повече време заедно
You put the phone in a drawer. It helps.||Прибираш телефона в чекмедже. Помага.
Part ways||Разделете се
You share out the books. {a} takes the good lamp.||Поделяте си книгите. {a} взима хубавата лампа.
{n} years married||{n} години брак
{a} still laughs at the same three jokes.||{a} още се смее на същите три вица.
Renew your vows (120)||Подновете клетвите си (120)
Same people, better shoes.||Същите хора, по-хубави обувки.
Dance in the kitchen||Танцувайте в кухнята
The radio plays your song, more or less.||По радиото върви вашата песен, горе-долу.
Promoted to {x}||Повишение: {x}
You now earn {n} coins a year. There is a new badge and a slightly better chair.||Вече печелиш {n} монети на година. Имаш нова табелка и малко по-хубав стол.
Celebrate||Празнувай
{a} was promoted to {x}.||{a} получи повишение: {x}.
{y} live on the {x}. Play as them? Your own family carries on with its life, and every home grows older together with yours.||Тук живеят {y}. Етаж: {x}. Искаш ли да играеш с тях? Твоето семейство продължава живота си, а всички домове остаряват заедно с твоя.
{y} lives on the {x}. Play as them? Your own family carries on with its life, and every home grows older together with yours.||Тук живее {y}. Етаж: {x}. Искаш ли да играеш с това семейство? Твоето продължава живота си, а всички домове остаряват заедно с твоя.
Play as this family||Играй с това семейство
Stay with my family||Остани при моето семейство
{a} looks around the room, one face at a time…||{a} оглежда хората, лице по лице…
Skip ahead||Прескочи
No spark tonight||Тази вечер няма искра
Nice people, but nobody makes {a}’s heart jump. {b} goes home alone with nothing gained.||Приятни хора, но сърцето на {a} не трепва за никого. {b} се прибира без никой и без нищо.
Go home||Прибери се
{a} only sees {b}||{a} вижда само {b}
It is that {x} hair. {a}, {n}, {y}, looks up at the same moment.||Заради тази коса е ({x}). {a}, {n}, {y}, вдига поглед в същия миг.
It is those {x} eyes. {a}, {n}, {y}, looks up at the same moment.||Заради тези {x} очи е. {a}, {n}, {y}, вдига поглед в същия миг.
It is a laugh just like {c}’s own. {a}, {n}, {y}, looks up at the same moment.||Смее се точно като {c}. {a}, {n}, {y}, вдига поглед в същия миг.
It is that smile. {a}, {n}, {y}, looks up at the same moment.||Заради тази усмивка е. {a}, {n}, {y}, вдига поглед в същия миг.
It is the way she listens. {a}, {n}, {y}, looks up at the same moment.||Заради начина, по който тя слуша. {a}, {n}, {y}, вдига поглед в същия миг.
It is the way he listens. {a}, {n}, {y}, looks up at the same moment.||Заради начина, по който той слуша. {a}, {n}, {y}, вдига поглед в същия миг.
It is something {c} cannot explain. {a}, {n}, {y}, looks up at the same moment.||Нещо, което {c} не може да обясни. {a}, {n}, {y}, вдига поглед в същия миг.
black||черна
dark brown||тъмнокафява
brown||кафява
auburn||кестенява
golden||златиста
blonde||руса
red||червена
midnight blue||среднощно синя
Go over and say hello||Приближи се и поздрави
Too shy, slip away||Твърде срамежливо, измъкни се
Busy shift||Натоварена смяна
Tap when the marker is in the green. Three rounds.||Натисни, когато белегът е в зеленото. Три рунда.
Interview: {x}||Интервю: {x}
“So, why should we pick you?”||„И така, защо да изберем теб?“
“People tend to like me.”||„Хората обикновено ме харесват.“
“I learn fast.”||„Уча бързо.“
“I never get tired.”||„Никога не се уморявам.“
“I am good with my hands.”||„Имам сръчни ръце.“
{a} started work: {x}.||{a} започна работа: {x}.
You are hired as {x}. You start on Monday.||Взимат те на работа: {x}. Започваш в понеделник.
They go with someone else, but you know what to say next time.||Избират друг, но следващия път вече знаеш какво да кажеш.
Somebody packs six jumpers and no socks.||Някой взима шест пуловера и нито един чорап.
You take the wrong bus and find the best view.||Качвате се на грешния автобус и откривате най-хубавата гледка.
Everyone agrees never to go home. Then someone gets hungry.||Всички решават никога да не се прибират. После някой огладнява.
Explore everything||Разгледайте всичко
Sore feet, full camera.||Уморени крака, пълен фотоапарат.
Do nothing, beautifully||Не правете нищо, но красиво
You wake up at eleven every single day.||Всеки ден се събуждаш в единайсет.
Romantic evening||Романтична вечер
You take yourself out for dinner. Excellent company.||Извеждаш се на вечеря сам[h:/а]. Отлична компания.
You and {a} miss the last boat back on purpose.||Ти и {a} нарочно изпускате последната лодка.
Holiday: {x}.||Почивка: {x}.
Where will it be?||Къде ще бъде?
A bigger wedding brings more joy, and more folding chairs.||По-голямата сватба носи повече радост и повече сгъваеми столове.
The family name||Фамилията
What will it say on the doorbell?||Какво ще пише на звънеца?
Keep both names||Запазете и двете имена
The vows||Обетите
{a} is smiling and slightly shaking. So are you.||{a} се усмихва и леко трепери. Ти също.
“I will always save you the last slice.”||„Винаги ще ти пазя последното парче.“
“You are my favourite adventure.”||„Ти си любимото ми приключение.“
“I will make you laugh every day.”||„Ще те разсмивам всеки ден.“
“I love the way you see the world.”||„Обичам начина, по който виждаш света.“
{a} laughs and cries at once. Perfect words.||{a} се смее и плаче едновременно. Съвършени думи.
You are married. Somebody’s uncle is already dancing.||Женени сте. Нечий чичо вече играе хоро.
It is time||Време е
{a} stops in the middle of a sentence, puts both hands on her tummy and breathes in deep. The air begins to glitter.||{a} спира по средата на изречението, слага двете си ръце на корема и диша дълбоко. Въздухът започва да блести.
{a} stops in the middle of a sentence, puts both hands on her tummy and breathes in deep. The air begins to glitter. {b} comes running in two different shoes.||{a} спира по средата на изречението, слага двете си ръце на корема и диша дълбоко. Въздухът започва да блести. {b} дотичва с две различни обувки.
Look up!||Погледни нагоре!
Look up again!||Погледни пак нагоре!
The first waves||Първите вълни
Stronger now||Все по-силно
Nearly there||Почти стигнахме
The midwife holds her hand. The midwife smiles: “Slow and deep. You are doing it.”||Акушерката държи ръката ѝ и се усмихва: „Бавно и дълбоко. Справяш се.“
{a} holds her hand. The midwife smiles: “Slow and deep. You are doing it.”||{a} държи ръката ѝ. Акушерката се усмихва: „Бавно и дълбоко. Справяш се.“
{a} squeezes so hard that the bed creaks. The waves come closer together.||{a} стиска толкова силно, че леглото скърца. Вълните идват все по-често.
{a} squeezes so hard that {b} goes pale. The waves come closer together.||{a} стиска толкова силно, че {b} пребледнява. Вълните идват все по-често.
“I can see the head,” says the midwife. “Rest a moment, then we go.”||„Виждам главичката“, казва акушерката. „Почини си малко и продължаваме.“
Breathe in… and out||Вдишай… и издишай
There is another one!||Има още едно!
One big push||Един голям напън
Stay right there. The stars are opening again.||Не мърдай оттам. Звездите пак се отварят.
Everyone in the room holds their breath with her. Something above the bed starts to glitter.||Всички в стаята затаяват дъх с нея. Нещо над леглото започва да блести.
Push!||Напъни!
Surprise! Twins!||Изненада! Близнаци!
Surprise! It’s a girl!||Изненада! Момиче е!
Surprise! It’s a boy!||Изненада! Момче е!
Twins!||Близнаци!
It’s a girl!||Момиче е!
It’s a boy!||Момче е!
Nobody planned this one, and nobody minds.||Никой не го е планирал и никой не съжалява.
Stars open above her, and a glowing little bundle floats down into {a}’s arms.||Над нея се отварят звезди и едно светещо вързопче се спуска в ръцете на {a}.
Tiny hands, enormous opinions and {x} eyes.||Мънички ръчички, огромно мнение и {x} очи.
Trait: {x}.||Черта: {x}.
Name||Име
Welcome home||Добре дошло у дома
{a} was born.||Роди се {a}.
Welcome, {a}||Добре дошъл[a:/ла], {a}
{a} is {n}, arrives with one suitcase and a firm view on bedtime.||{a} е на {n}, пристига с едно куфарче и твърдо мнение кога се ляга.
Show them their room||Покажи стаята
{a} adopted {b}.||{a} осинови {b}.
{a} turns 18||{a} навършва 18
The cap flies further than expected. What comes next?||Шапката лети по-далеч от очакваното. Какво следва?
University (400)||Университет (400)
{a} went to university.||{a} замина да следва.
{a} packs books and your best pan.||{a} събира книгите и най-хубавия ти тиган.
Apprenticeship||Чиракуване
{a} comes home with sawdust and a payslip.||{a} се прибира със стърготини и първа заплата.
A year of travel (150)||Година пътуване (150)
Postcards arrive from places you have to look up.||Идват картички от места, които трябва да търсиш на картата.
Straight to work||Направо на работа
{a} starts as {x}.||{a} започва работа: {x}.
{a}, you are not well||{a}, не си добре
{a} is not well||{a} не е добре
It started as a cough. Now {a} cannot get out of bed, and the doctor looks serious.||Започна с кашлица. Сега {a} не може да стане от леглото, а лекарят е сериозен.
The best hospital (350)||Най-добрата болница (350)
Long corridors, kind nurses and bad soup. Three weeks later {a} walks home and hugs everyone twice.||Дълги коридори, мили сестри и лоша супа. След три седмици {a} се прибира и прегръща всички по два пъти.
Doctor and medicine (120)||Лекар и лекарства (120)
The fever breaks on a Tuesday night. {a} asks for toast, and the whole family cheers.||Температурата пада във вторник вечерта. {a} иска препечена филийка и цялото семейство ликува.
Rest, soup and love at home||Почивка, супа и обич вкъщи
You take turns by the bed. Slowly, the colour comes back to {a}’s cheeks.||Редувате се до леглото. Бавно руменината се връща по бузите на {a}.
A quiet morning||Тиха утрин
On the mend||Оздравяване
Goodbye, {a}||Сбогом, {a}
{a} lived to {n}, and leaves {m} children and a full wall of photos.||{a} доживя до {n} и оставя {m} деца и стена, пълна със снимки.
{a} lived to {n}, and leaves 1 child and a full wall of photos.||{a} доживя до {n} и оставя едно дете и стена, пълна със снимки.
{a} lived to {n}, and leaves a full wall of photos.||{a} доживя до {n} и оставя стена, пълна със снимки.
It was far too soon.||Беше твърде рано.
Their portrait goes up in the living room.||Портретът вече виси в хола.
Remember them||Запомни ги
The end of the line||Краят на рода
The apartment passes to a new family. Your story lasted {n} generation and {m} years.||Апартаментът преминава към ново семейство. Историята ви продължи {n} поколение и {m} години.
The apartment passes to a new family. Your story lasted {n} generations and {m} years.||Апартаментът преминава към ново семейство. Историята ви продължи {n} поколения и {m} години.
Start a new family||Започни ново семейство
Who takes the keys?||Кой взима ключовете?
Choose who carries the family on.||Избери кой ще продължи рода.
Relatives look after {a} for {n} years.||Роднини се грижат за {a} в продължение на {n} години.
{a} turns the key. The door still sticks.||{a} завърта ключа. Вратата още заяжда.
{a} turns the key. Generation {n} begins.||{a} завърта ключа. Започва поколение {n}.
A new chapter||Нова глава
{n} energy||{n} енергия
Retired||Пенсионер
Baby||Бебе
Crawling||Пълзи
First steps||Първи стъпки
At school||На училище
No job||Без работа
You||Ти
Your husband||Твоят съпруг
Your wife||Твоята съпруга
Your fiancé||Твоят годеник
Your fiancée||Твоята годеница
Your boyfriend||Твоят приятел
Your girlfriend||Твоята приятелка
husband||съпруг
wife||съпруга
fiancé||годеник
fiancée||годеница
boyfriend||приятел
girlfriend||приятелка
Your daughter||Твоя дъщеря
Your son||Твой син
Your mother||Твоята майка
Your father||Твоят баща
Your grandson||Твой внук
Your granddaughter||Твоя внучка
Your sister||Твоя сестра
Your brother||Твой брат
Your son-in-law||Твой зет
Your daughter-in-law||Твоя снаха
{a}, {n}||{a}, {n}
The months pass by themselves, and a new year starts after December. Spend your energy on work, love and family. In a hurry? Tap Next year. The top bar shows coins, energy and mood. Tap people and furniture in the apartment, too, or tap a neighbour’s windows to play their family.||Месеците минават сами, а след декември започва нова година. Вложи енергията си в работа, любов и семейство. Ако бързаш, натисни „Догодина“. Горе виждаш монетите, енергията и настроението. Можеш да докосваш хората и мебелите в апартамента, а с докосване на прозорците на съсед играеш с неговото семейство.
At home||Вкъщи
Done for this year||Готово за тази година
Your neighbours||Твоите съседи
{n} at home||{n} вкъщи
Go on holiday||Замини на почивка
{n} coins||{n} монети
visited||посетено
mood||настроение
Furnish the apartment||Обзаведи апартамента
{a} works as a {x} ({y}), earning {n} a year.||{a} работи: {x} ({y}), {n} монети на година.
{a} works as an {x} ({y}), earning {n} a year.||{a} работи: {x} ({y}), {n} монети на година.
Progress to {x} (needs {y} {n})||Напредък към: {x} (трябва {y} {n})
You are at the top of this career.||На върха на тази кариера си.
Work a busy shift||Поеми натоварена смяна
Quit||Напусни
Look for something else||Потърси нещо друго
You are retired and draw a small pension. You can still apply for work.||В пенсия си и получаваш малка сума. Все още можеш да кандидатстваш за работа.
You have no job yet. Pick one that suits your skills.||Още нямаш работа. Избери такава, която подхожда на уменията ти.
{x} {n}||{x} {n}
Household: earns {n} a year, bills {m}.||Домакинство: приходи {n} на година, сметки {m}.
Other openings||Други свободни места
Openings||Свободни места
from {n} a year||от {n} на година
good odds||добри шансове
fair odds||средни шансове
long shot||малък шанс
Love life||Любовен живот
Nobody special yet. Go out and meet someone.||Още няма никой специален. Излез и се запознай с някого.
Go out and look around||Излез и се огледай
{a} decides who feels right. Sometimes nobody does.||{a} решава кой е правилният човек. Понякога не е никой.
Women||Жени
Men||Мъже
Anyone||Всички
Generation {n}||Поколение {n}
{n} of {m} places at home||{n} от {m} места вкъщи
expecting||чака бебе
Grow the family||Увеличи семейството
Try for a baby||Опитайте за бебе
Expecting||Чакате бебе
Not possible now||Сега не може
Move in together first||Първо заживейте заедно
Moved out||Изнесли се
with {a}||с {a}
{n} kids||{n} деца
{n} child||{n} дете
Family tree||Родословно дърво
Child of {a} and {b}||Дете на {a} и {b}
Child of {a}||Дете на {a}
Family album||Семеен албум
Journal||Дневник
Your story starts here.||Историята ти започва тук.
Game||Игра
Sound: off||Звук: изключен
Sound: on||Звук: включен
Early deaths: on||Ранна смърт: включена
Early deaths: off||Ранна смърт: изключена
New family on this floor||Ново семейство на този етаж
Tap again to replace this family||Натисни пак, за да смениш семейството
Start the whole building over||Започни цялата сграда отначало
Tap again to erase all three families||Натисни пак, за да изтриеш и трите семейства
Saved automatically.||Играта се запазва сама.
Needs affection {n}||Трябва обич {n}
Ask to be a couple||Предложи да сте двойка
Move in together||Заживейте заедно
Free||Безплатно
Propose||Предложи брак
Plan the wedding||Планирайте сватбата
From 60 coins||От 60 монети
Tap again to part ways||Натисни пак, за да се разделите
Divorce||Развод
Break up||Раздяла
Back||Назад
Affection {n}||Обич {n}
Loves: {x}.||Обича: {x}.
Dislikes: {x}.||Не обича: {x}.
Big moments||Големи моменти
Friendly||Приятелски
Dates||Срещи
done||направено
Closeness {n}||Близост {n}
Romance||Любов
See all love actions||Виж всички любовни действия
Breastfeed||Накърми
Give a bottle||Дай шише
Hold in your arms||Вземи на ръце
Sing a lullaby||Изпей приспивна песен
Hug||Прегръдка
Play outside||Играйте навън
Help with homework||Помогни с домашните
Bake together||Печете заедно
Make music||Свирете заедно
Have a heart-to-heart||Поговорете от сърце
Hear old stories||Чуй стари истории
Cook together||Гответе заедно
Have a long talk||Поговорете дълго
Play cards||Играйте карти
Pass on the keys||Предай ключовете
Play on as {a}||Продължи като {a}
Help them move out||Помогни с изнасянето
Frees a place at home||Освобождава място вкъщи
Apartment family||Семейство в апартамента
One apartment, one key, and every generation after you. Who moves in first?||Един апартамент, един ключ и всяко поколение след теб. Кой се нанася първи?
First name||Име
Family name||Фамилия
Woman||Жена
Man||Мъж
Surprise me||Изненадай ме
Change skin||Цвят на кожата
Change hair colour||Цвят на косата
Change hairstyle||Прическа
Change top||Горнище
Change trousers||Панталон
Change skirt or trousers||Пола или панталон
Trait||Черта
Move in||Нанеси се
Now!||Сега!
Nice.||Браво.
Missed.||Пропуск.
{n} to go.||Остават {n}.
Rough shift||Тежка смяна
Decent shift||Прилична смяна
Great shift||Страхотна смяна
Perfect shift||Съвършена смяна
Tips: {n} coins.||Бакшиши: {n} монети.
Career progress +{n}.||Напредък в кариерата +{n}.
You feel better||Чувстваш се по-добре
{a} is now {x}||{a}: вече {x}
You hand in your keycard||Предаваш служебната си карта
{a} delivered||Доставено: {a}
Three boxes of books and one lamp. It feels like home.||Три кашона книги и една лампа. Вече е дом.
You part ways.||Разделяте се.
Rarely, grown-ups can now die young||Вече, макар и рядко, възрастните може да си отидат рано
People now only pass away in old age||Вече хората си отиват само на преклонна възраст
Loaded your saved family||Запазеното ти семейство е заредено
Deep breath, everyone. That helped.||Дълбоко вдишване, всички. Помогна.
You make tea. Nobody can shout with tea.||Правиш чай. С чай никой не може да вика.
Somebody laughs first. It is over.||Някой се засмива пръв. Край на спора.
{a} and {b} argue about {x}. Tap them to help.||{a} и {b} спорят. Повод: {x}. Докосни ги, за да помогнеш.
whose turn it is to do the dishes||чий ред е да мие чиниите
the window: open or closed||отворен или затворен прозорец
wet towels on the bed||мокри кърпи на леглото
who forgot the milk||кой забрави млякото
money and new shoes||парите и новите обувки
snoring||хъркането
the last biscuit||последната бисквита
who touched whose things||кой е пипал чужди неща
whose turn it is on the sofa||чий ред е на дивана
a very unfair board game||една много нечестна настолна игра
coming home late||късното прибиране
the state of that room||бъркотията в стаята
loud music||силната музика
homework||домашните
Off to work. Back soon!||Всички на работа. Скоро се връщаме!
Off to work and school. Back soon!||На работа и на училище. Скоро се връщаме!
Off to school. Back soon!||На училище. Скоро се връщаме!
{a} lets go of the sofa…||{a} пуска дивана…
First steps! {a} walks to {b}||Първи стъпки! {a} върви към {b}
{a} took the first steps, straight into {b}’s arms.||{a} направи първите си стъпки, право в прегръдките на {b}.
Wait, is that a tummy? {a} is expecting!||Чакай, това коремче ли е? {a} чака бебе!
{a} has a little bump||{a} вече има малко коремче
That is a big bump. Two pairs of feet are kicking!||Голямо коремче! Ритат два чифта крачета!
The bump is getting round. The baby kicks!||Коремчето се закръгля. Бебето рита!
{a} is ready to meet the baby||{a} е готова да посрещне бебето
{a} found out a baby is on the way.||{a} разбра, че чака бебе.
Ice cream! Mood +6, 8 coins||Сладолед! Настроение +6, 8 монети
Not enough coins for an ice cream||Няма достатъчно монети за сладолед
One ice cream a year is plenty. All right, maybe next summer.||Един сладолед на година стига. Добре де, може би следващото лято.
The snowman waves back||Снежният човек ти помахва
“Lovely evening, isn’t it?”||„Хубава вечер, нали?“
“Nice windows!”||„Хубави прозорци!“
“Excuse me, which way to the park?”||„Извинете, накъде е паркът?“
“Say hello to the family!”||„Много поздрави на семейството!“
Letters! News from the {a} family: {z}||Писма! Новини от семейство {a+}: {z}
Only bills and a pizza flyer||Само сметки и реклама за пица
{a} from the {x} waves hello||{a} от {x!} ти маха за поздрав
{a} moved out to live with {b}.||{a} се изнесе, за да живее с {b}.
{a} moved back home.||{a} се върна у дома.
You hear that {a} has found someone.||Чуваш, че {a} вече си има някого.
{a} married {b} from the {x} and moved out.||{a} и {b} от {x!} се ожениха и се изнесоха заедно.
You two families are not on speaking terms.||Двете семейства не си говорят.
Things are a little cool between you.||Отношенията ви са малко хладни.
You greet each other on the stairs.||Поздравявате се по стълбите.
You are good friends.||Вие сте добри приятели.
You are like one big family.||Като едно голямо семейство сте.
feud||вражда
cool||хладно
polite||учтиво
friends||приятели
close friends||близки приятели
Single neighbours||Необвързани съседи
You knock with a silly excuse about the post. {a} laughs and lets you in.||Чукаш с глупаво извинение за пощата. {a} се смее и те пуска вътре.
The lift gets stuck for ten minutes. {a} has biscuits.||Асансьорът засяда за десет минути. {a} има бисквити.
You both reach for the same letterbox. {a} blushes first.||Двамата посягате към една и съща пощенска кутия. {a} се изчервява пръв[a:/а].
Invite them for coffee (1 energy)||Покани ги на кафе (1 енергия)
Make peace with a cake (15)||Сдобри се с торта (15)
Bring them a cake (15)||Занеси им торта (15)
You ring the bell and say sorry first. They say it at the same time.||Звъниш и се извиняваш пръв[h:/а]. Те го казват в същия миг.
They cut it on the doorstep and everyone gets a slice.||Режат я още на прага и за всеки има парче.
Complain about the noise||Оплачи се от шума
A quiet day at home (free)||Тих ден вкъщи (без пари)
Not this time||Не този път
You tell old stories, eat what there is and laugh a lot. It costs nothing.||Разказвате си стари истории, хапвате каквото има и много се смеете. Не струва нищо.
Easy-going||Спокоен характер
Gentle||Нежен характер
Jealous||Ревнив характер
Hot-tempered||Избухлив характер
Distant||Хладен характер
Unfaithful||Неверен характер
Controlling||Властен характер
Violent||Насилствен характер
Temperament: ?||Нрав: ?
Temperament: {x}||Нрав: {x}
Hard stories: on||Тежки истории: включени
Hard stories: off||Тежки истории: изключени
Some relationships can turn dangerous, with a way out||Някои връзки могат да станат опасни, но винаги има изход
Nobody turns violent any more||Вече никой не посяга на никого
{a} has learned to do things differently.||{a} се научи да постъпва по друг начин.
A good sign||Добър знак
A small warning||Малко предупреждение
Tell {a} that you noticed||Кажи на {a}, че си забелязал[h:/а]
Just enjoy it||Просто се наслади
Talk about it||Поговори за това
Pretend not to notice||Направи се, че не забелязваш
Break up with {a}||Раздели се с {a}
You smile all the way home.||Усмихваш се през целия път към вкъщи.
You tell yourself it was only once.||Казваш си, че е било само веднъж.
It hurts for a while. Then one morning it does not.||Известно време боли. После една сутрин вече не боли.
{a} laughs when a bus splashes you both.||{a} се смее, когато автобус опръсква и двама ви.
You talk until the café closes. {a} is exactly as easy-going as it seems.||Говорите, докато кафенето затвори. {a} е точно толкова спокоен човек, колкото изглежда.
{a} walks an old lady home in the rain and says nothing about it.||{a} изпраща една баба до дома ѝ в дъжда и дори не го споменава.
{a} blushes and changes the subject. You like that.||{a} се изчервява и сменя темата. Това ти харесва.
{a} asks who you were with. Twice.||{a} пита с кого си бил[h:/а]. Два пъти.
{a} admits it: other people near you make everything go tight inside.||{a} си признава: щом до теб има други хора, нещо вътре се свива.
{a} shouts at a waiter because the soup is cold.||{a} крещи на сервитьора, защото супата е студена.
{a} is sorry five minutes later. The waiter is still cross.||След пет минути {a} съжалява. Сервитьорът още се сърди.
{a} forgets that you were meeting and sends a thumbs-up.||{a} забравя за срещата ви и праща вдигнат палец.
{a} says feelings are difficult to say out loud. At least that was one.||{a} казва, че за чувства се говори трудно. Е, поне това беше едно.
{a} always puts the phone face down.||{a} винаги оставя телефона с екрана надолу.
{a} says it is only friends. There seem to be a lot of friends.||{a} казва, че са само приятели. Май са доста приятели.
{a} orders your food without asking what you want.||{a} поръчва храната ти, без да пита какво искаш.
{a} says it is only out of love. It does not feel like love.||{a} казва, че е само от любов. Не се усеща като любов.
The lift is late, and {a} punches the wall next to you. Then come flowers.||Асансьорът се бави и {a} удря стената до теб. После идват цветя.
{a} says you made it happen. Nobody makes anybody do that. Remember this.||{a} казва, че вината е твоя. Никой не кара никого да прави такова нещо. Запомни го.
Who is that?||Кой е това?
{a} has read your messages and wants to know who every single name is.||{a} е прочел[a:/а] съобщенията ти и иска да знае кой стои зад всяко име.
Show everything, calmly||Покажи всичко спокойно
It is the dentist, your aunt and a man about a sofa. {a} looks at the floor.||Това са зъболекарят, леля ти и един човек за дивана. {a} гледа в пода.
“My messages are mine”||„Съобщенията ми са си мои“
A cold evening, but a clear line. {a} thinks about it for a week.||Студена вечер, но ясна граница. {a} мисли за това цяла седмица.
Go to a counsellor together||Идете заедно на психолог
Something has changed. {a} asks how your day was, and simply listens.||Нещо се е променило. {a} пита как е минал денят ти и просто слуша.
{a} talks about being left once, long ago. It is a beginning.||{a} разказва за една стара раздяла. Това е начало.
You smiled at the neighbour||Усмихна се на съседите
{a} counted. Four seconds, apparently.||{a} е броил[a:/а]. Четири секунди, както изглежда.
Laugh and kiss {a}||Засмей се и целуни {a}
{a} tries to stay angry and fails.||{a} се опитва да се сърди, но не успява.
{a} does not find it funny at all.||На {a} изобщо не [a:му/ѝ] е смешно.
Shout back||Отвърни с викове
Now the neighbour knows about it too.||Сега и съседите знаят.
Say that this hurts you||Кажи, че това те наранява
{a} goes quiet, and later says sorry properly.||{a} утихва, а по-късно се извинява както трябва.
The wrong lid||Грешният капак
{a} cannot find the lid for the blue pot. The whole stairwell hears about it.||{a} не може да намери капака на синята тенджера. Целият вход научава.
Go for a walk until it is over||Излез на разходка, докато мине
When you come back, there is soup and an apology.||Когато се връщаш, има супа и извинение.
Shout louder||Викай по-силно
You both win. You both lose. The lid was in the oven.||И двамата печелите. И двамата губите. Капакът беше във фурната.
Suggest a course for calm nerves||Предложи курс за здрави нерви
{a} counts to ten, gets to four and laughs. It works.||{a} брои до десет, стига до четири и се засмива. Действа.
{a} breathes in, breathes out and rolls both eyes. But goes back next week.||{a} вдишва, издишва и върти очи. Но следващата седмица пак отива.
A slammed door||Затръшната врата
{a} is so angry that a picture falls off the wall.||{a} е толкова ядосан[a:/а], че една картина пада от стената.
Hang it up again and wait||Закачи я пак и изчакай
An hour later {a} brings the hammer and a quiet sorry.||След час {a} носи чука и едно тихо „извинявай“.
“Not in this tone”||„Не с този тон“
{a} starts the sentence again, from the beginning, more softly.||{a} започва изречението отначало, вече по-меко.
What day is it today?||Кой ден сме днес?
You put on something nice. {a} is reading about lawnmowers.||Обличаш нещо хубаво. {a} чете за косачки.
Say what you miss||Кажи какво ти липсва
{a} puts the magazine down and holds your hand. Clumsily, but for a long time.||{a} оставя списанието и хваща ръката ти. Непохватно, но задълго.
Go out with friends instead||Излез с приятели
You dance until two. {a} is asleep when you come home.||Танцуваш до два. Когато се прибираш, {a} спи.
Say nothing||Не казвай нищо
The silence has its own chair at the table now.||Мълчанието вече си има собствен стол на масата.
A message at midnight||Съобщение в полунощ
{a}’s phone lights up. “I miss you already.” It is not from you.||Телефонът на {a} светва. „Вече ми липсваш.“ Не е от теб.
Ask, straight out||Попитай направо
{a} tells you everything. It is worse than you thought and better than not knowing.||{a} ти разказва всичко. По-лошо е, отколкото мислеше, и по-добре, отколкото да не знаеш.
Forgive, one last time||Прости за последен път
{a} promises again. You both know how this sentence ends.||{a} пак обещава. И двамата знаете как свършва това изречение.
{a} cries, deletes the number and means it.||{a} плаче, изтрива номера и наистина го мисли.
{a} promises. You sleep badly.||{a} обещава. Спиш лошо.
It is over||Това е краят
You put {a}’s shoes outside the door, very neatly.||Подреждаш обувките на {a} пред вратата, много старателно.
Where is the money going?||Къде отиват парите?
{a} wants to keep your bank card, and to decide which friends are good for you.||{a} иска да държи банковата ти карта и да решава кои приятели са добри за теб.
“No. I decide that myself”||„Не. Това го решавам аз“
{a} sulks for a week. You keep the card and the friends.||{a} се цупи цяла седмица. Картата и приятелите си остават при теб.
Give in||Отстъпи
It is quieter. It is also smaller. You miss your friends.||По-тихо е. Но и по-тясно. Приятелите ти липсват.
Talk to a friend about it||Поговори с приятел
Your friend says out loud what you had only been thinking.||Приятелят ти изрича на глас това, което ти само си мислеше.
Leave {a}||Напусни {a}
You pack the good pan, the photographs and your own bank card.||Прибираш хубавия тиган, снимките и собствената си банкова карта.
Soup and socks||Супа и чорапи
You had a terrible day. {a} has made soup and warmed your socks on the radiator.||Денят ти беше ужасен. {a} е сготвил[a:/а] супа и е стоплил[a:/а] чорапите ти на радиатора.
Fall asleep on {a}’s shoulder||Заспи на рамото на {a}
You wake up at three. {a} has not moved.||Събуждаш се в три. {a} не е помръднал[a:/а].
Do the dishes together||Измийте чиниите заедно
It takes an hour, because you keep stopping to dance.||Отнема час, защото все спирате да танцувате.
Nothing special||Нищо особено
{a} fixes the tap, hums, and asks whether you want tea.||{a} поправя чешмата, тананика си и пита дали искаш чай.
Yes, please||Да, моля
These are the evenings you will remember.||Точно такива вечери ще помниш.
Fix it together||Поправете я заедно
You are both soaked. The tap still drips, but more cheerfully.||И двамата сте мокри до кости. Чешмата още капе, но по-весело.
The broken plate||Счупената чиния
You are afraid at home||Страх те е у дома
{a} throws a plate at the wall. It hits nobody, but your hands will not stop shaking.||{a} хвърля чиния по стената. Не уцелва никого, но ръцете ти не спират да треперят.
The children are asleep.||Децата спят.
{a} breaks the door and grabs your arm. This is not an argument, and it is not your fault.||{a} разбива вратата и те сграбчва за ръката. Това не е спор и вината не е твоя.
The children are at a friend’s tonight.||Тази вечер децата са при приятели.
Go to a safe place tonight||Иди на сигурно място още тази вечер
You take the children, the papers and one bag.||Вземаш децата, документите и една чанта.
You take the papers and one bag.||Вземаш документите и една чанта.
A kind woman opens a door and asks nothing. A week later the flat is yours again, with a new lock.||Една добра жена отваря врата и не пита нищо. След седмица апартаментът пак е твой, с нова ключалка.
Call the police||Обади се в полицията
They come quickly and they believe you. {a} has to leave tonight and may not come back.||Идват бързо и ти вярват. {a} трябва да си тръгне още тази вечер и няма право да се връща.
Tell a friend everything||Разкажи всичко на приятел
Your friend is there in ten minutes and stays all night. In the morning {a} is gone, and the lock is changed.||Приятелят ти идва след десет минути и остава цяла нощ. На сутринта {a} вече го няма и ключалката е сменена.
Say nothing for now||Засега не казвай нищо
{a} brings flowers and promises. Promises are not a plan. Keep your keys and papers close.||{a} носи цветя и обещания. Обещанията не са план. Дръж ключовете и документите си подръка.
The first quiet morning||Първата тиха сутрин
Nobody shouts. The kettle hums. You notice that your shoulders have come down.||Никой не вика. Чайникът бръмчи. Усещаш как раменете ти най-после се отпускат.
Open all the windows||Отвори всички прозорци
The flat smells of rain and toast. It is yours.||Вкъщи мирише на дъжд и препечен хляб. Домът е твой.
Talk to someone who understands||Поговори с някого, който разбира
It takes many Tuesdays. Every one of them helps.||Отнема много вторници. Всеки от тях помага.
Pancakes with the children||Палачинки с децата
Pancakes for breakfast||Палачинки за закуска
Nobody has to be quiet today.||Днес никой не трябва да пази тишина.
The divorce papers||Документите за развод
{a} wants a divorce||{a} иска развод
Two chairs, one lawyer, and {a} on the other side of the table.||Два стола, един адвокат и {a} от другата страна на масата.
It has been quiet between you for a long time. {a} says it first.||Отдавна между вас е тихо. {a} го казва пръв[a:/а].
A way out||Изход
You plan it quietly, with a friend and a lawyer. {a} will not be in the room.||Подготвяш го тихо, с приятел и адвокат. {a} няма да е в стаята.
Sign, and do not go back||Подпиши и не се връщай
The pen is cheap and the feeling is not. You are free.||Химикалката е евтина, но чувството не е. Свобода.
Part as friends||Разделете се като приятели
You hug in the car park, and it is strange and right.||Прегръщате се на паркинга и е странно, но правилно.
Everything in half||Всичко наполовина
Half the money, half the plates, and one sofa nobody wanted.||Половината пари, половината чинии и един диван, който никой не искаше.
Fight for every teaspoon||Бори се за всяка лъжичка
You win the teaspoons. It takes a year and costs a friendship.||Печелиш лъжичките. Отнема година и струва едно приятелство.
Tear the papers up||Скъсай документите
Ask for one more chance||Помоли за още един шанс
{a} looks at you for a long time. Then you go home together and talk until morning.||{a} те гледа дълго. После се прибирате заедно и говорите до сутринта.
{a} shakes a tired head. It is too late.||{a} уморено поклаща глава. Твърде късно е.
Telling the children||Как да кажем на децата
They already know that something is wrong. Children always do.||Те вече знаят, че нещо не е наред. Децата винаги знаят.
Tell them together with {a}||Кажете им заедно с {a}
“We both love you, and that will not change.” Somebody asks who keeps the cat.||„И двамата ви обичаме и това няма да се промени.“ Някой пита при кого остава котката.
Tell them on your own, honestly||Кажи им честно, насаме
There are tears, then questions, then everybody sleeps in one bed.||Има сълзи, после въпроси, а после всички спят в едно легло.
Say that everything is fine||Кажи, че всичко е наред
They nod politely. Nobody believes you.||Кимат учтиво. Никой не ти вярва.
{a} is at the door||{a} е на вратата
{a} has one suitcase and the children by the hand.||{a} носи един куфар и води децата за ръка.
{a} has one suitcase and red eyes.||{a} носи един куфар и очите са зачервени.
It was not safe at home.||Вкъщи не беше безопасно.
The marriage is over.||Бракът свърши.
“Can I stay for a while?”||„Може ли да остана за малко?“
Open the door wide||Отвори широко вратата
{a} sleeps for eleven hours. You make a bed for everyone.||{a} спи единайсет часа. Постилаш легло за всички.
Help with a flat of their own||Помогни със собствено жилище
Two rooms, a balcony and a door that locks from the inside.||Две стаи, балкон и врата, която се заключва отвътре.
Listen, and call every day||Изслушай и звъни всеки ден
By spring {a} laughs on the phone again.||До пролетта {a} пак се смее по телефона.
a message on the phone||съобщение в телефона
a smile that was too long||твърде дълга усмивка
who was at the party||кой е бил на партито
Something is strange||Нещо не е наред
Follow the clues||Проследи следите
An earring under the table. It is not yours, and it is not {a}’s.||Обеца под масата. Не е твоя и не е на {a}.
A lipstick mark on a white collar. Nobody at home owns that colour.||Следа от червило върху бяла яка. Никой вкъщи няма такъв цвят.
A folded note: “Friday, same place. Nobody must know!”||Сгъната бележка: „Петък, същото място. Никой не бива да знае!“
Two wine glasses in the sink. You were not at home yesterday.||Две чаши за вино в мивката. Вчера теб те нямаше вкъщи.
{a} goes red up to the ears. “You were not supposed to find out yet!”||{a} се изчервява до ушите. „Още не трябваше да разбираш!“
{a} is silent for a long time. Then: “Yes.”||{a} дълго мълчи. После: „Да.“
“You are imagining things,” says {a}, and looks at the lamp.||„Въобразяваш си“, казва {a} и гледа лампата.
Hide under the bed and wait (1 energy)||Скрий се под леглото и чакай (1 енергия)
Follow {a} in the evening (1 energy)||Проследи {a} вечерта (1 енергия)
Two streets, one tram, a yellow door. You take a deep breath and ring the bell.||Две улици, един трамвай, жълта врата. Поемаш дълбоко въздух и звъниш.
You lose {a} at the tram stop and come home with wet shoes.||Изгубваш {a} на трамвайната спирка и се прибираш с мокри обувки.
Ask straight out||Попитай направо
Forget about it||Забрави за това
You put it in the drawer with the other things you do not think about.||Прибираш го в чекмеджето при другите неща, за които не мислиш.
So it is true||Значи е вярно
{a} and {b} from the {x}. For months. The room is suddenly very small.||{a} и {b} от {x!}. От месеци. Стаята изведнъж става много тясна.
{a} and {b}. For months. The room is suddenly very small.||{a} и {b}. От месеци. Стаята изведнъж става много тясна.
Throw the shoes out of the window||Изхвърли обувките през прозореца
Left shoe, right shoe, guitar. The whole street applauds.||Лява обувка, дясна обувка, китара. Цялата улица ръкопляска.
Cry, shout, and then talk all night||Плачи, викай, а после говорете цяла нощ
By morning you know everything. {a} ends it with {b}, on the phone, in front of you.||До сутринта знаеш всичко. {a} скъсва с {b} по телефона, пред теб.
Forgive, if it ends today||Прости, ако свърши още днес
{a} promises. You want to believe it, and that is the hard part.||{a} обещава. Иска ти се да повярваш и точно това е трудното.
Take a small revenge||Отмъсти си мъничко
Every left sock is gone, the coffee is salt, and {a} has a fish behind the radiator.||Всички леви чорапи ги няма, кафето е със сол, а {a} си има риба зад радиатора.
“Surprise!”||„Изненада!“
It was a party. For you. {a} had been planning it for weeks, badly.||Било е парти. За теб. {a} го подготвя от седмици, и то доста зле.
Dance until the neighbours join in||Танцувай, докато се включат и съседите
Dancing lessons||Уроци по танци
{a} has been learning to dance in secret, for your anniversary. The lipstick is the teacher’s. She is seventy-four.||{a} тайно се учи да танцува за годишнината ви. Червилото е на учителката. Тя е на седемдесет и четири.
Ask for this dance||Покани на този танц
A secret pie||Тайният пай
{a} has been taking cooking lessons and wanted to surprise you. The pie is terrible. You eat it all.||{a} ходи на уроци по готвене и иска да те изненада. Паят е ужасен. Изяждаш го целия.
Ask for seconds||Поискай допълнително
A painting||Картина
{a} had your portrait painted. It took five Fridays and has your nose exactly right.||{a} е поръчал[a:/а] твой портрет. Отне пет петъка и носът ти е съвсем точен.
Hang it in the best place||Закачи го на най-хубавото място
You laugh until you cry. You will never tell anyone what you had been thinking.||Смееш се до сълзи. Никога няма да кажеш на никого какво си мислеше.
Admit what you were afraid of||Признай от какво те беше страх
{a} holds you for a long time. “Silly. There is only you.”||{a} дълго те прегръща. „Глупости. За мен има само един човек и това си ти.“
A suitcase in the hallway||Куфар в коридора
{a} is in love with somebody else: {b} from the {x}. It has been going on for years.||{a} обича друг човек: {b} от {x!}. Това продължава от години.
{a} is in love with somebody else: {b}. It has been going on for years.||{a} обича друг човек: {b}. Това продължава от години.
Hold the door open||Задръж вратата отворена
You close it again behind them, and lean on it for a while.||Затваряш я след тях и дълго стоиш, облегнат[h:/а] на нея.
Keep the good sofa||Запази хубавия диван
You keep the sofa, the lamp and the last word.||За теб остават диванът, лампата и последната дума.
The bed sneezed||Леглото кихна
{a} lifts the blanket. {b} waves politely from under the bed.||{a} повдига одеялото. {b} учтиво маха изпод леглото.
Tell the truth and end it||Кажи истината и сложи край
It is the longest night of your life. {a} climbs out of the window with one shoe.||Това е най-дългата нощ в живота ти. {a} излиза през прозореца с една обувка.
“This is the plumber”||„Това е водопроводчикът“
Unbelievably, it works. {a} has to repair the tap.||Невероятно, но минава. {a} трябва да поправи чешмата.
{a} knows the plumber. The plumber is called Marta.||{a} познава водопроводчика. Водопроводчикът се казва Марта.
You leave with one bag and {a}. Nobody on the stairs says good morning.||Тръгваш си с една чанта и с {a}. Никой по стълбите не казва добро утро.
The front door clicked. Who was that?||Входната врата щракна. Кой беше това?
That was close. {a} got away.||На косъм. {a} успя да се измъкне.
Nobody noticed. Your heart is still racing.||Никой не забеляза. Сърцето ти още препуска.
Secret meeting||Тайна среща
Needs affection 35||Нужна е обич 35
nobody must know||никой не бива да знае
risk low||риск: малък
risk medium||риск: среден
risk high||риск: голям
The walls are now {x}.||Стените вече са в нов цвят: {x}.
{a} is painting the walls: {x}||{a} боядисва стените. Цвят: {x}
{a} chose a new sofa||{a} избра нов диван
{a} chose a new sofa.||{a} избра нов диван.
{a} chose a new bed||{a} избра ново легло
{a} chose a new bed.||{a} избра ново легло.
{a} chose a new kitchen||{a} избра нова кухня
{a} chose a new kitchen.||{a} избра нова кухня.
{a} chose new shelves and cupboards||{a} избра нови рафтове и шкафове
{a} chose new shelves and cupboards.||{a} избра нови рафтове и шкафове.
{a} chose new curtains||{a} избра нови пердета
{a} chose new curtains.||{a} избра нови пердета.
{a} chose a new lamp||{a} избра нова лампа
{a} chose a new lamp.||{a} избра нова лампа.
warm honey||топъл мед
sage green||градински чай
sea blue||морско синьо
dusty rose||пепел от рози
lavender||лавандула
cream||крем
terracotta||теракота
mint||мента
sunny yellow||слънчево жълто
pearl grey||перлено сиво
petrol||петролно синьо
burgundy||бордо
peach||праскова
sky blue||небесно синьо
Somebody in seat 14A waves back.||Някой на място 14A ти маха.
The banner says: “Will you marry me?” Someone on the street shouts yes!||На плаката пише: „Ще се омъжиш ли за мен?“ Някой на улицата вика „Да!“
The helicopter is looking for a lost cat. The cat is on your roof.||Хеликоптерът търси изгубена котка. Котката е на твоя покрив.
They throw down a paper heart. It lands on your windowsill.||Пускат ти хартиено сърце. То каца на перваза ти.
January||Януари
February||Февруари
March||Март
April||Април
May||Май
June||Юни
July||Юли
August||Август
September||Септември
October||Октомври
November||Ноември
December||Декември
Done for this season||Готово за този сезон
No energy left. It comes back in January.||Няма повече енергия. Връща се през януари.
The lift is busy. Somebody is on the way.||Асансьорът е зает. Някой пътува.
The lift is going down.||Асансьорът слиза надолу.
Ding! The lift is on its way to you.||Дзън! Асансьорът идва при теб.
A map of all generations||Карта на всички поколения
Show everyone||Покажи всички
Only close family||Само близките
Me||Аз
Your line||Твоята линия
Other branches||Други клони
Couple||Двойка
Separated, adopted||Разделени, осиновени
Drag the map to move around. Tap a person to see their closest family.||Плъзгай картата с пръст. Докосни човек, за да видиш най-близките му.
Head of the family||Глава на семейството
· Head of the family||· Глава на семейството
Parents:||Родители:
Children:||Деца:
Together with:||Заедно с:
Married to:||В брак с:
Separated from:||Раздяла с:
{n} years old||{n} г.
Open||Отвори
{a} is moving out today||Днес {a} се изнася
{a} and {b} are moving out today||Днес {a} и {b} се изнасят
{a} is moving in today||Днес {a} се нанася
{a} and {b} are moving in today||Днес {a} и {b} се нанасят
{a} from the {x} is moving out||{a} от {x!} се изнася
{a} from the {x} is moving in||{a} се нанася. Етаж: {x}
A new family is moving in on the {x}||Ново семейство се нанася. Етаж: {x}
Good luck, {a}! Come and visit soon.||Успех, {a}! Идвай често на гости.
Welcome home, {a}!||Добре дош[a:ъл/ла] вкъщи, {a}!
Whole building||Цялата сграда
The rings||Халките
Two little boxes on the table. Which rings will you wear?||Две малки кутийки на масата. Кои халки ще носите?
Gold||Златни
Silver||Сребърни
Rose gold||От розово злато
Gold with a blue stone||Златни със синьо камъче
Engagement ring with a small diamond||Годежен пръстен с малък диамант
Still wears the wedding ring||Още носи брачната халка
Gold wedding ring||Златна халка
Silver wedding ring||Сребърна халка
Rose gold wedding ring||Халка от розово злато
Gold with a blue stone wedding ring||Златна халка със синьо камъче
Gold wedding ring, since {n}||Златна халка от {n} г.
Silver wedding ring, since {n}||Сребърна халка от {n} г.
Rose gold wedding ring, since {n}||Халка от розово злато от {n} г.
Gold with a blue stone wedding ring, since {n}||Златна халка със синьо камъче от {n} г.
Wears glasses||Носи очила
{a} wears glasses now. Suddenly the newspaper has letters again.||{a} вече носи очила. Изведнъж вестникът пак има букви.
Loves romantic dresses||Обича романтични рокли
Loves classic elegance||Обича класическата елегантност
Loves comfortable clothes||Обича удобните дрехи
Loves colours and flowers||Обича цветове и цветя
Loves everything that sparkles||Обича всичко, което блести
Take a photo together||Снимайте се заедно
Tickle fight||Гъделичкане
Pillow fight||Бой с възглавници
Bring breakfast||Поднеси закуска
Give a little gift||Подари нещо малко
Kiss on the cheek||Целувка по бузата
Rub noses||Потъркайте носове
Shoulder massage||Масаж на раменете
Cuddle under a blanket||Гушкане под одеяло
Pick up and spin||Вдигни и завърти
Forty photos, and you both blink in thirty-nine.||Четиридесет снимки и на тридесет и девет от тях мигате.
Your thumb is in every picture.||Палецът ти е на всяка снимка.
{a} surrenders after eleven seconds.||{a} се предава след единадесет секунди.
{a} is not ticklish. Not even a little.||{a} няма гъдел. Нито капка.
Feathers everywhere. Nobody will ever admit who started.||Навсякъде има пера. Никой никога няма да си признае кой е започнал.
You hit the lamp. {a} looks at the lamp, then at you.||Уцелваш лампата. {a} поглежда лампата, после теб.
{a} eats slowly, to make the morning longer.||{a} се храни бавно, за да е по-дълга сутринта.
The toast is black and the coffee is cold. {a} is brave.||Филийката е черна, а кафето е студено. {a} се държи храбро.
{a} shakes the box, guesses wrong and hugs you anyway.||{a} разклаща кутията, не познава и пак те прегръща.
{a} already has two of those.||{a} вече има две такива.
{a} smiles at nothing for the rest of the day.||{a} се усмихва без причина до края на деня.
{a} turns at the wrong moment. You kiss an ear.||{a} се обръща в грешния момент. Целуваш едно ухо.
Two cold noses, one very warm kitchen.||Два студени носа и една много топла кухня.
{a} sneezes. It was close.||{a} киха. Беше на косъм.
{a} melts like butter in the sun.||{a} се топи като масло на слънце.
{a} jumps. That was the ticklish spot.||{a} подскача. Точно там има гъдел.
One blanket, two mugs and no plans at all.||Едно одеяло, две чаши и никакви планове.
{a} takes the whole blanket, as always.||{a} взема цялото одеяло, както винаги.
The room goes round, and {a} laughs out loud.||Стаята се върти, а {a} се смее на глас.
Your back makes a sound. {a} brings you ice.||Гърбът ти изпуква. {a} ти носи лед.
Where to live||Къде да живеете
Two separate games. Each one keeps its own families.||Две отделни игри. Всяка пази своите семейства.
Apartment building||Жилищен блок
Three families, one floor each||Три семейства, всяко на свой етаж
Family house||Семейна къща
One family. Starts small, grows to three floors||Едно семейство. Започва с малка къща и стига до три етажа
Continue there||Продължи там
One small house, one garden, and every generation after you. Who moves in first?||Една малка къща, една градина и всяко поколение след теб. Кой се нанася първи?
This is your first little house. Work, save coins and the family will build a second and a third floor. The months pass by themselves, and a new year starts after December.||Това е първата ви малка къща. Работете, пестете монети и семейството ще построи втори и трети етаж. Месеците минават сами, а след декември започва нова година.
Your house||Вашата къща
One floor and a garden. There is room for {n} people. When the family has {m} coins, it starts building by itself.||Един етаж и градина. Има място за {n} души. Когато семейството събере {m} монети, започва да строи само.
Two floors. There is room for {n} people. When the family has {m} coins, it starts building by itself.||Два етажа. Има място за {n} души. Когато семейството събере {m} монети, започва да строи само.
Three floors, a big roof and room for {n} people.||Три етажа, голям покрив и място за {n} души.
Build a second floor||Построй втори етаж
Build a third floor||Построй трети етаж
The builders are here! Your house gets a second floor.||Майсторите дойдоха! Къщата ви получава втори етаж.
The builders are here! Your house gets a third floor.||Майсторите дойдоха! Къщата ви получава трети етаж.
The new floor is ready!||Новият етаж е готов!
The {a} family built a second floor.||Семейство {a} построи втори етаж.
The {a} family built a third floor.||Семейство {a} построи трети етаж.
Welcome back, {a} family||Добре дошли отново, семейство {a}
Tap again to erase this family||Докосни пак, за да изтриеш това семейство
Start over with a new family||Започни отначало с ново семейство
The 1970s are here: flared trousers, disco and colour television.||Настъпиха 70-те години: чарлстони, диско и цветна телевизия.
The 1990s are here: denim, boomboxes and the first home computers.||Настъпиха 90-те години: дънки, касетофони и първите домашни компютри.
The 2010s are here: flat screens and quick little cars.||Настъпи 2010 година: плоски екрани и бързи малки коли.
The 2040s are here: electric cars, green roofs and a robot vacuum.||Настъпиха 2040-те години: електрически коли, зелени покриви и прахосмукачка робот.
The 2070s are here: flying cars, and a robot moves in to help.||Настъпиха 2070-те години: летящи коли, а вкъщи идва робот помощник.
Welcome to {n}!||Добре дошли в {n} година!
Time machine||Машина на времето
Take your whole family to another age. Everybody stays the same age, and your story goes on from there.||Пренеси цялото семейство в друго време. Всички остават на същата възраст, а историята ви продължава оттам.
Radios, old cars, swing dresses||Радиоапарати, стари коли, широки рокли
Disco, flares, bright patterns||Диско, чарлстони, ярки шарки
Denim, neon and boomboxes||Дънки, неон и касетофони
Today||Днес
Electric cars, green roofs||Електрически коли, зелени покриви
Flying cars and robots||Летящи коли и роботи
Start in 1950||Започни през 1950
Live through every decade||Изживей всяко десетилетие
Start today||Започни днес
And see the future||И виж бъдещето
South Korea||Южна Корея
Curved tile roofs, a tower on the hill||Извити покриви с керемиди, кула на хълма
Annyeong! Welcome to your house in South Korea.||Аньон! Добре дошли в къщата си в Южна Корея.
South Korea · tap to choose another country||Южна Корея · докосни за друга държава
Japan||Япония
Paper windows, Mount Fuji, cherry trees||Хартиени прозорци, Фуджи и цъфнали вишни
Konnichiwa! Welcome to your house in Japan.||Коничиуа! Добре дошли в къщата си в Япония.
Japan · tap to choose another country||Япония · докосни за друга държава
China||Китай
Red pillars, lanterns, the Great Wall||Червени колони, фенери и Великата стена
Nǐ hǎo! Welcome to your house in China.||Ни хао! Добре дошли в къщата си в Китай.
China · tap to choose another country||Китай · докосни за друга държава
Italy||Италия
Terracotta roof, cypresses, a leaning tower||Керемиден покрив, кипариси и наклонена кула
Ciao! Welcome to your house in Italy.||Чао! Добре дошли в къщата си в Италия.
Italy · tap to choose another country||Италия · докосни за друга държава
Bulgaria||България
Old Revival house, Vitosha, golden domes||Възрожденска къща, Витоша и златни куполи
Zdraveyte! Welcome to your house in Bulgaria.||Здравейте! Добре дошли в къщата си в България.
Bulgaria · tap to choose another country||България · докосни за друга държава
Russia||Русия
Carved wooden house, birches, bright domes||Резбована дървена къща, брези и пъстри куполи
Privet! Welcome to your house in Russia.||Привет! Добре дошли в къщата си в Русия.
Russia · tap to choose another country||Русия · докосни за друга държава
United States||САЩ
White wooden house, skyscrapers||Бяла дървена къща и небостъргачи
Hi there! Welcome to your house in the United States.||Здрасти! Добре дошли в къщата си в САЩ.
United States · tap to choose another country||САЩ · докосни за друга държава
Spain||Испания
Barcelona, the Sagrada Família, the sea||Барселона, Саграда Фамилия и морето
¡Hola! Welcome to your house in Spain.||Ола! Добре дошли в къщата си в Испания.
Spain · tap to choose another country||Испания · докосни за друга държава
Egypt||Египет
Flat roof with a terrace, pyramids, palms||Плосък покрив с тераса, пирамиди и палми
Ahlan! Welcome to your house in Egypt.||Ахлан! Добре дошли в къщата си в Египет.
Egypt · tap to choose another country||Египет · докосни за друга държава
South Africa||Южна Африка
White curved gable, Table Mountain||Бяла извита фасада и планината Тейбъл
Sawubona! Welcome to your house in South Africa.||Саубона! Добре дошли в къщата си в Южна Африка.
South Africa · tap to choose another country||Южна Африка · докосни за друга държава
Algeria||Алжир
White house by the sea, blue domes||Бяла къща край морето и сини куполи
Salam! Welcome to your house in Algeria.||Салам! Добре дошли в къщата си в Алжир.
Algeria · tap to choose another country||Алжир · докосни за друга държава
Morocco||Мароко
Red clay walls, star tiles, Atlas mountains||Червени глинени стени, плочки със звезди и Атлас
Salam! Welcome to your house in Morocco.||Салам! Добре дошли в къщата си в Мароко.
Morocco · tap to choose another country||Мароко · докосни за друга държава
Choose a country. Starts small, grows to three floors||Избери държава. Започва с малка къща и стига до три етажа
Where is your house?||Къде е твоята къща?
Every country is its own game with its own family. You can always come back to each one.||Всяка държава е отделна игра със свое семейство. Винаги можеш да се върнеш към всяка от тях.
Continue with your family there||Продължи със семейството си там
Your first house||Първата ти къща
The house in your home town||Къщата в родния ти град
New household||Ново домакинство
Start a completely new game||Започни напълно нова игра
House or flat, country, years||Къща или апартамент, държава, години
My households||Моите домакинства
Switch between your saved games||Премини към друга запазена игра
Households||Домакинства
Tap one to play it.||Докосни едно, за да играеш с него.
Opening your household…||Отваряме домакинството ти…
Where will your family live?||Къде ще живее семейството ти?
House||Къща
Flat||Апартамент
One family. Starts small and grows to three floors.||Едно семейство. Започва с малка къща и стига до три етажа.
One building, three families, one floor each.||Една сграда, три семейства, всяко на свой етаж.
Home town||Родният град
Which country?||Коя държава?
Which years?||Кои години?
Time goes on from there, all the way to the future.||Времето тръгва оттам и стига чак до бъдещето.
Who moves in first?||Кой се нанася пръв?
Close||Затвори
Delete||Изтрий
Sure?||Сигурно?
Generation {n}||{n}. поколение
Annyeong! Welcome to your flat in South Korea.||Аньон! Добре дошли в апартамента си в Южна Корея.
Konnichiwa! Welcome to your flat in Japan.||Коничиуа! Добре дошли в апартамента си в Япония.
Nǐ hǎo! Welcome to your flat in China.||Ни хао! Добре дошли в апартамента си в Китай.
Ciao! Welcome to your flat in Italy.||Чао! Добре дошли в апартамента си в Италия.
Zdraveyte! Welcome to your flat in Bulgaria.||Здравейте! Добре дошли в апартамента си в България.
Privet! Welcome to your flat in Russia.||Привет! Добре дошли в апартамента си в Русия.
Hi there! Welcome to your flat in the United States.||Здрасти! Добре дошли в апартамента си в САЩ.
¡Hola! Welcome to your flat in Spain.||Ола! Добре дошли в апартамента си в Испания.
Ahlan! Welcome to your flat in Egypt.||Ахлан! Добре дошли в апартамента си в Египет.
Sawubona! Welcome to your flat in South Africa.||Саубона! Добре дошли в апартамента си в Южна Африка.
Salam! Welcome to your flat in Algeria.||Салам! Добре дошли в апартамента си в Алжир.
Salam! Welcome to your flat in Morocco.||Салам! Добре дошли в апартамента си в Мароко.
the United States||САЩ
your old city||стария ти град
From South Korea||От Южна Корея
From Japan||От Япония
From China||От Китай
From Italy||От Италия
From Bulgaria||От България
From Russia||От Русия
From the United States||От САЩ
From Spain||От Испания
From Egypt||От Египет
From South Africa||От Южна Африка
From Algeria||От Алжир
From Morocco||От Мароко
kimchi stew||яхния с кимчи
ramen||рамен
dumplings||кнедли
lasagne||лазаня
banitsa||баница
borscht||борш
pancakes||палачинки
paella||паеля
koshari||кошари
bobotie||боботи
couscous||кускус
tagine||тажин
Roots: {x}||Корени: {x}
lives in {x}||живее в {x}
An evening of all nations||Вечер на всички нации
It is that accent. {a}, {n}, {y}, looks up at the same moment.||Заради този акцент е. {a}, {n}, {y}, вдига поглед в същия миг.
And teaches you your first word: “{x}”||И те учи на първата ти дума: „{x}“
Suitcases packed! Next stop: {x}.||Куфарите са готови! Следваща спирка: {x}.
Welcome back to your old city!||Добре дошли обратно в стария град!
The {a} family moved to {x}.||Семейство {a+} се премести в {x}.
{a} and {b} from {x} are going out.||{a} и {b} от {x} ходят заедно.
{a} married {b} and moved to {x}.||{a} и {b} се ожениха и заминаха за {x}.
You cry through the whole ceremony and blame the flowers. {a} and {b} are moving to {x}. You learn to say hello: “{y}”||Плачеш през цялата церемония и обвиняваш цветята. {a} и {b} заминават за {x}. Учиш се да казваш „здравей“: „{y}“
You miss home||Мъчно ти е за дома
{a} misses home||На {a} [a:му/ѝ] е мъчно за дома
You catch yourself humming an old song from {x}.||Усещаш се, че си тананикаш стара песен от {x}.
{a} looks at old photos of {x} and goes very quiet.||{a} разглежда стари снимки от {x} и притихва.
Let’s move there together||Да се преместим там заедно
Go there for a long holiday (120)||Идете там на дълга почивка (120)
Two weeks, eleven relatives and far too much {x}. Everyone comes home happy.||Две седмици, единайсет роднини и прекалено много {x}. Всички се прибират щастливи.
Our home is here now||Домът ни вече е тук
You hang one more photo on the wall and make tea.||Закачаш още една снимка на стената и правиш чай.
{a} nods. One more photo goes up on the wall.||{a} кима. На стената се появява още една снимка.
A new word every day||По една нова дума на ден
{a} puts little notes all over the kitchen, so that you can learn the language of {x}.||{a} лепи бележки из цялата кухня, за да научиш езика на {x}.
Learn them all by heart||Научи ги всичките наизуст
You ask {a}’s mother on the phone how she is. By accident, you ask how her horse is. She adores you.||Питаш по телефона майката на {a} как е. Без да искаш, питаш как е конят ѝ. Тя те обожава.
Teach {a} your funniest words||Научи {a} на най-смешните си думи
Now {a} uses them at the bakery. The whole queue is laughing.||Сега {a} ги използва в пекарната. Цялата опашка се смее.
A taste of {x}||Вкусът на {x}
You cook {x}, exactly the way it is made at home.||Готвиш {x} точно както се прави у дома.
{a} cooks {x}, exactly the way it is made at home.||{a} готви {x} точно както се прави у дома.
Everyone wants more||Всички искат още
Not a crumb is left, and the kitchen smells wonderful for days.||Не остава и троха, а кухнята ухае прекрасно дни наред.
Write the recipe down||Запиши рецептата
The secret ingredient is patience. And a lot of garlic.||Тайната съставка е търпение. И много чесън.
Move to {x}||Преместване в {x}
Move back to your old city||Връщане в стария град
The whole family||Цялото семейство
Another country||Друга държава
Everyone at home comes along. You can always move back.||Всички вкъщи идват с теб. Винаги можете да се върнете.
Annyeong!||Аньон!
Konnichiwa!||Коничиуа!
Nǐ hǎo!||Ни хао!
Ciao!||Чао!
Zdraveyte!||Здравейте!
Privet!||Привет!
Hi there!||Здрасти!
¡Hola!||Ола!
Ahlan!||Ахлан!
Sawubona!||Саубона!
Salam!||Салам!
Only you||Само ти
Just the two of you||Само вие двамата
Just the two of them||Само двамата
The two of you and your children||Вие двамата и децата ви
You and your children||Ти и децата ти
{a} and {b} moved to {x}.||{a} и {b} се преместиха в {x}.
{a} moved to {x}.||{a} се премести в {x}.
{a} and {b} are moving to {x}!||{a} и {b} се местят в {x}!
{a} married {b} in {x}.||{a} и {b} се ожениха в {x}.
You fly to {x}, cry through the whole ceremony and blame the flowers.||Летиш до {x}, плачеш през цялата церемония и обвиняваш цветята.
{a} is moving to {x}||{a} заминава за {x}
{a} and {b} want to try life there, just the two of them. You pack far too many sandwiches.||{a} и {b} искат да опитат живота там, само двамата. Приготвяш им прекалено много сандвичи.
Move to {x} with {a}||Преместване в {x} с {a}
Only the two of you go, with your small children. Everyone else stays here, and you can visit them at any time.||Тръгвате само вие двамата с малките си деца. Всички други остават тук и можеш да ги посетиш по всяко време.
You can always move back.||Винаги можете да се върнете.
Let’s move there, just us||Да се преместим там, само ние
Your family in other homes||Семейството ти в други домове
{y} live in {x}. Play as them? Your own family carries on with its life, and every home grows older together with yours.||Тук живеят {y}. Държава: {x}. Искаш ли да играеш с тях? Твоето семейство продължава живота си, а всички домове остаряват заедно с твоя.
{y} lives in {x}. Play as them? Your own family carries on with its life, and every home grows older together with yours.||Тук живее {y}. Държава: {x}. Искаш ли да играеш с това семейство? Твоето продължава живота си, а всички домове остаряват заедно с твоя.
The dreams of {a}||Мечтите на {a}
{n} of {m} came true||{n} от {m} се сбъднаха
A dream of {a}||Мечта на {a}
an old dream of {a}||стара мечта на {a}
Came true in {n}||Сбъдна се през {n}
Every dream came true||Всички мечти се сбъднаха
Dreams that came true before||Мечти, сбъднати преди
A dream came true: {x} (+{n})||Сбъдната мечта: {x} (+{n})
A dream came true: {x}||Сбъдната мечта: {x}
A dream of {a} came true: {x}.||Мечта на {a} се сбъдна: {x}.
{a} has a new dream: {x}||{a} има нова мечта: {x}
Get married||Сватба
Find someone special first||Първо намери специален човек
Fall in love with someone from {x}||Любов с човек от {x}
Try an evening of all nations||Опитай „Вечер на всички нации“
Be married for 25 years||25 години заедно в брак
{n} of 25 years||{n} от 25 години
Become a parent||Да имам дете
A baby or an adopted child||Бебе или осиновено дете
Have three children||Да имам три деца
{n} of {m}||{n} от {m}
Have a grandchild||Да имам внуче
When your children grow up||Когато децата пораснат
Dream job: {x}||Мечтана работа: {x}
Now: {x}||Сега: {x}
Start at: {x}||Започни оттук: {x}
Swim in the sea||Да плувам в морето
Ski down a real mountain||Да карам ски в истинска планина
Get lost in a big city||Да се изгубя в голям град
Cross the desert with camels||Да прекося пустинята с камили
See the northern lights||Да видя северното сияние
Sleep in a hotel on the Moon||Да спя в хотел на Луната
Live in {x}||Да живея в {x}
A whole new life||Един съвсем нов живот
Own a real piano||Да имам истинско пиано
Look at the stars through a telescope||Да гледам звездите с телескоп
Have a hot tub at home||Да имам джакузи вкъщи
Have a dog||Да имам куче
Have a cat||Да имам котка
Paint pictures at home||Да рисувам картини вкъщи
Live in a house with three floors||Да живея в къща на три етажа
Save {n} coins||Да спестя {n} монети
Be the life of every party||Да съм душата на всяко парти
Become very wise||Да стана много мъдър човек
Get fit enough for a marathon||Да съм във форма за маратон
Make beautiful things by hand||Да правя красиви неща с ръцете си
{x} {n} of 8||{x} {n} от 8
Have neighbours who feel like family||Съседи, които са като семейство
Visits, coffee and cake||Гости, кафе и торта
Meet somebody new||Запознай се с някой нов
{a} and {b} are together. Looking around can cause trouble at home.||{a} и {b} са заедно. Срещите с други могат да донесат неприятности вкъщи.
Family abroad||Семейство в чужбина
The parents of {a}||Родителите на {a}
You have not met them yet||Още не се познавате
{n} people||{n} души
They are here now||Сега са тук
Invite them to stay||Покани ги на гости
You meet the parents of {a} for the first time!||За пръв път се срещаш с родителите на {a}!
{a} and {b} are here from {x}!||{a} и {b} пристигнаха от {x}!
{a} is here from {x}!||{a} пристигна от {x}!
{a} and {b} came to visit from {x}.||{a} и {b} дойдоха на гости от {x}.
{a} came to visit from {x}.||{a} дойде на гости от {x}.
{a} and {b} brought {x} and slip you {n} coins.||{a} и {b} донесоха {x} и ти пъхат {n} монети в ръката.
{a} brought {x} and slips you {n} coins.||{a} донесе {x} и ти пъха {n} монети в ръката.
{a} and {b} brought {x}, enough for the whole street.||{a} и {b} донесоха {x}, стига за цялата улица.
{a} brought {x}, enough for the whole street.||{a} донесе {x}, стига за цялата улица.
{a} and {b} brought cake from home.||{a} и {b} донесоха домашна торта.
{a} brought cake from home.||{a} донесе домашна торта.
{a} and {b} have to go home. The suitcases are full of your cake.||{a} и {b} трябва да си тръгват. Куфарите са пълни с твоята торта.
{a} has to go home. The suitcases are full of your cake.||{a} трябва да си тръгва. Куфарите са пълни с твоята торта.
Dream job||Мечтаната работа
{n} coins a year||{n} монети на година
Next step: {x}||Следваща стъпка: {x}
{x} {n} of {m}||{x} {n} от {m}
Look for a job||Потърси работа
Look for something new||Потърси нещо ново
{a} has no job at the moment.||В момента {a} няма работа.
{a} is retired and draws a small pension.||{a} е на пенсия.
Everyone at home||Всички вкъщи
Together you earn {n} a year. The bills are {m}.||Заедно печелите {n} на година. Сметките са {m}.
Quit this job||Напусни работата
Tap again to quit||Докосни пак, за да напуснеш
{a} is looking for a job||{a} си търси работа
{a} got a job!||{a} си намери работа!
No luck this time||Този път без късмет
Reading the ads…||Чете обявите…
At the interview…||На интервю…
Hired!||Да!
Rejected.||Отказ.
Try again||Опитай пак
It has always been the dream||Мечта още от дете
Good with people||Добре се разбира с хората
Loves to think||Обича да мисли
Cannot sit still||Не може да стои на едно място
Clever hands||Сръчни ръце
Wants to try something different||Иска да опита нещо различно
They wanted somebody with more experience.||Търсеха човек с повече опит.
The boss’s nephew got it.||Взеха племенника на шефа.
The wrong building, the wrong floor, one hour late.||Грешна сграда, грешен етаж, един час закъснение.
Too nervous: every answer was “yes”.||От притеснение на всеки въпрос отговорът беше „да“.
They will call back. Everybody knows what that means.||Щели да се обадят. Всички знаят какво значи това.
It went well until the coffee landed on the boss.||Вървеше чудесно, докато кафето не се изля върху шефа.
They only asked one question: “When can you start?”||Зададоха само един въпрос: „Кога може да започнете?“
The whole room was laughing by the end.||Накрая цялата стая се смееше.
A firm handshake and a brand-new badge.||Здраво ръкостискане и чисто нова значка.
They stopped looking after the first five minutes.||След първите пет минути спряха да търсят друг.
The boss used to live on the same street.||Шефът е живял на същата улица.
{a} got the job: {x}!||{a} получи работата: {x}!
{x}: they said no.||{x}: отказаха.
Look for work at: {x}||Търси работа тук: {x}
What they wish for||За какво си мечтаят
This home has everything they ever wanted.||В този дом има всичко, което са си пожелавали.
{a} wants a {x}||{a} иска: {x}
{a} wants an {x}||{a} иска: {x}
{a} bought a {x}.||{a} купи: {x}.
{a} bought an {x}.||{a} купи: {x}.
{a} bought a {x}!||{a} купи: {x}!
{a} bought an {x}!||{a} купи: {x}!
The delivery is here!||Доставката пристигна!
Paid for and on the way!||Платено и вече пътува!
No shopping at the moment||В момента не пазаруват
First the family saves for the next floor||Първо семейството пести за следващия етаж
They will buy it next year||Ще го купят догодина
Saving up: {n} of {m} coins||Спестени: {n} от {m} монети
Suggest something else||Предложи нещо друго
They think again||Ще помислят пак
Go shopping again||Нека пак пазаруват
No shopping for now||Засега без пазаруване
They buy what they wish for||Купуват каквото си пожелаят
Keep the coins together||Монетите остават
Wants to watch films together in the evening||Иска вечер да гледат филми заедно
Has cold feet every morning||Всяка сутрин краката са ледени
Says hello to every cat on the street||Поздравява всяка котка на улицата
Has already chosen a name||Името вече е избрано
Wants something green by the window||Иска нещо зелено до прозореца
Could watch fish for hours||Може да гледа рибки с часове
Plays on the table with all ten fingers||Свири по масата с всичките си десет пръста
Has an idea and cannot stop typing in the air||Има идея и пише с пръсти във въздуха
The old drawer does not close any more||Старото чекмедже вече не се затваря
Draws on every envelope||Рисува по всеки плик
Runs up and down just for fun||Тича нагоре-надолу просто за удоволствие
Wants to repair everything in the house||Иска да поправи всичко вкъщи
Looks at the stars every night||Всяка нощ гледа звездите
Dreams of warm water after a long day||Мечтае за топла вода след дълъг ден
Go out||Излез навън
Out looking for love…||Навън, в търсене на любовта…
{a} chooses where to go and who feels right. Sometimes nobody does.||{a} сам[a:/а] избира къде да отиде и кой е правилният човек. Понякога не е никой.
Go out, and one day it will happen||Излизай, и един ден ще се случи
{a} looks around…||{a} се оглежда…
{a} gets dressed up and goes out…||{a} се облича хубаво и излиза…
Three coffees, two hours and nobody interesting.||Три кафета, два часа и никой интересен.
Everybody only had eyes for the books.||Всички гледаха само в книгите.
Only the pigeons wanted to talk.||Само гълъбите искаха да говорят.
Too loud to hear a single name.||Толкова шумно, че не се чу нито едно име.
So many countries, and not one spark.||Толкова много държави и нито една искра.
{a} comes home alone.||{a} се прибира сам[a:/а].
{a} went out and came home alone.||{a} излезе и се прибра сам[a:/а].
{a} met {b}.||{a} се запозна с {b}.
{a} comes home singing.||{a} се прибира с песен.
{a} could not say a word. Maybe next time.||{a} не успя да каже и дума. Може би следващия път.
Somebody at home has something to ask you||Някой вкъщи иска да те пита нещо
Pause||Пауза
Go on||Продължи
{a} said goodbye to the old job: {x}.||{a} се сбогува със старата работа: {x}.
A fresh start||Ново начало
{a} had to leave a job behind: {x}. Nobody has voted for a new mayor here yet.||{a} остави работата си: {x}. Тук още никой не е гласувал за нов кмет.
{a} had to leave a job behind: {x}. Here it starts with a new interview.||{a} остави работата си: {x}. Тук всичко започва с ново интервю.
Separated||Разделени
Adopted||Осиновени
Find me||Намери ме
Bigger||По-голямо
Smaller||По-малко
{a} hides something behind the back…||{a} крие нещо зад гърба си…
{a}: “Will you marry me?”||{a}: „Ще се омъжиш ли за мен?“
{a}: “Yes! Of course, yes!”||{a}: „Да! Разбира се, че да!“
{a}: “Yes! What took you so long?”||{a}: „Да! Защо се бави толкова?“
{a}: “Yes, yes and yes again!”||{a}: „Да, да и пак да!“
{a}: “I thought you would never ask. Yes!”||{a}: „Мислех, че никога няма да попиташ. Да!“
{a}: “Yes! But get up, your knee is on a toy.”||{a}: „Да! Но стани, коляното ти е върху играчка.“
{a}: “It is too soon for me.”||{a}: „Твърде рано е за мен.“
{a}: “I love you, but I am not ready.”||{a}: „Обичам те, но не съм готов[a:/а].“
{a}: “I need to find myself first.”||{a}: „Първо трябва да намеря себе си.“
{a}: “Not like this. Not yet.”||{a}: „Не така. Не още.“
{a}: “My heart says wait.”||{a}: „Сърцето ми казва да почакаме.“
{a} and {b} are engaged!||{a} и {b} се сгодиха!
{a} proposed to {b}. The answer was no.||{a} предложи брак на {b}. Отговорът беше „не“.
The answer was no||Отговорът беше „не“
{a} helps {b} up. The ring goes back into the pocket.||{a} помага на {b} да се изправи. Пръстенът се връща в джоба.
Give it time||Дайте му време
Nobody runs away. The ring waits in a drawer, under the socks.||Никой не бяга. Пръстенът чака в чекмеджето, под чорапите.
Talk about it all night||Говорете цяла нощ
By morning you both know what was missing. It was not love.||На сутринта и двамата знаете какво е липсвало. Не е била любовта.
It gets late, and the words get sharper. You both need a few quiet days.||Става късно, а думите стават по-остри. И двамата имате нужда от няколко тихи дни.
You both cry a little. Then the door closes.||И двамата поплаквате малко. После вратата се затваря.
Not again this year||Не и тази година отново
Yes!||Да!
No…||Не…
{a}: “Will you spend your life with me?”||{a}: „Ще споделиш ли живота си с мен?“
Scratch, scratch, scratch…||Търк, търк, търк…
Show me||Покажи ми
Well, let it lie there.||Е, нека си лежи там.
Chuseok||Чусок
Celebrate Chuseok||Празнувай Чусок
The harvest moon is round and bright. Everyone puts on a hanbok.||Есенната луна е кръгла и ярка. Всички обличат ханбок.
Make songpyeon together||Направете сонгпьон заедно
Set the table for the ancestors||Подредете трапезата за предците
Dance under the full moon||Танцувайте под пълната луна
Watch the moon and make a wish||Гледайте луната и си пожелайте нещо
Half-moon rice cakes, white, green and pink. Whoever makes the prettiest one will have beautiful children, people say.||Оризови сладки като полумесец, бели, зелени и розови. Който направи най-хубавата, ще има красиви деца, така казват хората.
Everyone bows twice. For a moment it feels as if the whole family is here.||Всички се покланят два пъти. За миг сякаш цялото семейство е тук.
Everyone bows twice. The bowl of rice in the middle is for {a}.||Всички се покланят два пъти. Купичката ориз в средата е за {a}.
Hand in hand, round and round, until the neighbours join the circle.||Ръка за ръка, в кръг, докато и съседите се хванат на хорото.
Nobody says the wish out loud. Then it would not come true.||Никой не казва желанието си на глас. Иначе няма да се сбъдне.
{a} and {b} go down for a late snack||{a} и {b} слизат да хапнат нещо преди лягане
{a} goes down for a late snack||{a} слиза да хапне нещо преди лягане
Extra spicy, please!||Много лютиво, моля!
The cook gives you one skewer more. For good looks.||Готвачката ти дава едно шишче повече. Заради красивите очи.
Hot soup in a paper cup. The best cup of the day.||Гореща супа в хартиена чашка. Най-хубавата чаша за деня.
Someone burns their tongue and orders again.||Някой си изгаря езика и поръчва пак.
The tent opens later in the morning||Шатрата отваря по-късно сутринта
Story||История
Settings||Настройки
The story of {a}||Историята на {a}
Dreams||Мечти
Memories||Спомени
Everything||Всичко
Show more||Покажи още
Sound||Звук
Early deaths||Ранна смърт
Hard stories||Тежки истории
What may happen||Какво може да се случи
Rarely, a grown-up can die young||Рядко възрастен може да си отиде млад
Somebody else moves in here||Тук се нанася друго семейство
This cannot be undone||Това не може да се върне назад
since {n}||от {n} г.
A quiet evening||Тиха вечер
Something nice to eat, a good film and an early night||Нещо вкусно, хубав филм и ранно лягане
Run, run, run!||Тичай, тичай, тичай!
Water! Fresh water!||Вода! Прясна вода!
The lights are back!||Токът дойде!
Namsan Tower in Seoul||Кулата Намсан в Сеул
Mount Fuji and a red pagoda||Фуджи и червена пагода
The Great Wall||Великата китайска стена
The Leaning Tower of Pisa||Наклонената кула в Пиза
Alexander Nevsky and Vitosha||„Александър Невски“ и Витоша
Saint Basil’s Cathedral||Храмът „Свети Василий“
The Statue of Liberty||Статуята на свободата
The Sagrada Família||Саграда Фамилия
The Pyramids of Giza||Пирамидите в Гиза
Table Mountain||Планината Тейбъл
The white mosque by the sea||Бялата джамия край морето
The Koutoubia and the Atlas||Кутубия и Атласките планини
Blue lights outside||Сини светлини навън
An ambulance stops outside. {a} from the {x} is {n} and does not feel well.||Линейка спира отвън. {a} от {x!} е на {n} и не се чувства добре.
An ambulance stops outside. {a} from the house next door is {n} and does not feel well.||Линейка спира отвън. {a} от съседната къща е на {n} и не се чувства добре.
Go along to the hospital||Иди с тях до болницата
You hold a warm hand all the way and tell the silliest jokes you know.||През целия път държиш една топла ръка и разказваш най-глупавите вицове, които знаеш.
Look after their home||Погрижи се за дома им
You water the plants, feed the goldfish and leave a light on.||Поливаш цветята, храниш рибката и оставяш една лампа да свети.
Bring soup to {b}||Занеси супа на {b}
You find {b} in a long white corridor. The two of you share one spoon and a lot of hope.||Намираш {b} в дълъг бял коридор. Двамата си поделяте една лъжица и много надежда.
Ask the whole street to help||Помоли цялата улица за помощ
By evening there is a list, a spare key and far too many cakes.||До вечерта има списък, резервен ключ и прекалено много сладкиши.
Home again!||Отново у дома!
{a} climbs out of a taxi with a walking stick and a big smile. The whole street claps.||{a} слиза от такси с бастун и широка усмивка. Цялата улица ръкопляска.
{a} climbs out of a taxi, a little embarrassed. It was only the third slice of cake.||{a} слиза от такси с леко виновен вид. Било е само заради третото парче торта.
{a} climbs out of a taxi. The doctor has forbidden ladders, roofs and dancing on tables.||{a} слиза от такси. Лекарят е забранил стълби, покриви и танци по масите.
Clap with everyone||Ръкопляскай с всички
{a} bows like a film star and nearly loses the walking stick.||{a} се покланя като филмова звезда и за малко да изпусне бастуна.
Cook a welcome dinner (30)||Сготви вечеря за добре дошли (30)
Three kinds of soup, one long table and no cake at all.||Три вида супа, една дълга маса и никаква торта.
One window stays dark||Един прозорец остава тъмен
{a} does not come home. One by one, the neighbours light candles, until the whole street is glowing for {b}.||{a} не се прибира у дома. Един по един съседите палят свещи, докато цялата улица засияе за {b}.
{a} does not come home. One by one, the neighbours light candles, until the whole street is glowing.||{a} не се прибира у дома. Един по един съседите палят свещи, докато цялата улица засияе.
Light a candle too||Запали и ти свещ
Nobody says much. Nobody goes inside for a long time.||Никой не говори много. Никой не се прибира дълго време.
Take a pot of soup to {b}||Занеси тенджера супа на {b}
You do not know what to say, so you bring two spoons.||Не знаеш какво да кажеш, затова носиш две лъжици.
Tell a story about {a}||Разкажи история за {a}
Everybody knows one. In the end, people laugh and cry at the same time.||Всеки знае по една. Накрая хората се смеят и плачат едновременно.
{a} came home from the hospital, and the whole street clapped.||{a} се прибира от болницата и цялата улица ръкопляска.
{a} passed away at {n}. The whole street lit candles.||{a} почина на {n}. Цялата улица запали свещи.
A big question||Един голям въпрос
{a} wants to ask {b} something important. The words are ready, but they do not come out.||{a} иска да попита {b} нещо важно. Думите са готови, но не излизат.
Ask: “Do you ever want children?”||Попитай: „Искаш ли някога деца?“
Not today||Не днес
The question goes back into the pocket. It will still be there tomorrow.||Въпросът се връща в джоба. И утре ще е там.
{a} sits down next to you and takes a deep breath. “Do you ever want children?”||{a} сяда до теб и си поема дълбоко въздух. „Искаш ли някога деца?“
“Yes, I do”||„Да, искам“
“Not now, maybe later”||„Не сега, може би по-късно“
“No, never”||„Не, никога“
{a} laughs, cries a little and starts counting the rooms.||{a} се смее, поплаква си малко и започва да брои стаите.
{a} nods. “I can wait. Just do not forget the question.”||{a} кима. „Мога да чакам. Само не забравяй въпроса.“
{a} is quiet for a long time and then takes your hand. “Then it will be the two of us.”||{a} дълго мълчи, а после хваща ръката ти. „Тогава ще сме само двамата.“
{a} nods, washes the cups and goes to bed early.||{a} кима, измива чашите и си ляга рано.
{a} puts the cup down and says nothing for a long time.||{a} оставя чашата и дълго не казва нищо.
Wait for the answer||Изчакай отговора
{a} smiles before the question is finished. “I thought you would never ask.”||{a} се усмихва още преди края на въпроса. „Мислех, че никога няма да попиташ.“
A very long hug||Една много дълга прегръдка
Neither of you sleeps much that night. There is so much to talk about.||Тази нощ никой от двама ви не спи много. Има толкова за говорене.
Start with the names||Започнете с имената
After two hours you have eleven names and agree on none of them.||След два часа имате единайсет имена и не сте съгласни за нито едно.
Not now||Не сега
{a} looks at the floor. “I do not want children now. Maybe one day I will feel different.”||{a} гледа в пода. „Сега не искам деца. Може би някой ден ще мисля друго.“
“I can wait”||„Мога да чакам“
{a} holds your hand a little tighter.||{a} стиска ръката ти малко по-силно.
Say that it hurts||Кажи, че боли
You are both quiet for the rest of the evening. But now you both know.||Двамата мълчите до края на вечерта. Но вече и двамата знаете.
Never||Никога
{a} is gentle about it, but very clear. “I have never wanted children, and I do not think I ever will.”||{a} го казва нежно, но съвсем ясно. „Децата никога не са били моята мечта и не мисля, че някога ще бъдат.“
Stay together and accept it||Останете заедно и го приеми
It hurts, and it will hurt for a while. But a life without {a} would hurt more.||Боли и ще боли известно време. Но живот без {a} би болял повече.
“I do not know if I can”||„Не знам дали мога“
Something small breaks that evening. Nobody says it out loud.||Тази вечер нещо малко се счупва. Никой не го казва на глас.
The question comes back||Въпросът се връща
Years have passed. {a} never stopped hoping. Do you feel different about children now?||Минаха години. {a} не спря да се надява. Мислиш ли вече друго за децата?
“Yes, I have changed my mind”||„Да, вече мисля друго“
{a} does not say a word and just holds you.||{a} не казва нито дума и просто те прегръща.
“No, and I never will”||„Не, и никога няма да искам“
Two tiny shoes||Две мънички обувки
{a} puts two tiny shoes on the table. “I have changed my mind. If you still want to.”||{a} слага две мънички обувки на масата. „Вече мисля друго. Ако и ти още искаш.“
“Yes, I still do”||„Да, още искам“
You both look at the shoes all evening. They are smaller than a spoon.||Цяла вечер двамата гледате обувките. По-малки са от лъжица.
“It is too late for me”||„За мен вече е късно“
The shoes go into a drawer, and it stays just the two of you.||Обувките отиват в едно чекмедже и оставате само двамата.
Years have passed, and {a} has thought about it for a long time. “I am sure now. I do not want children.”||Минаха години на дълго мислене. {a} казва тихо: „Вече знам със сигурност. Не искам деца.“
A good quiet evening||Една хубава тиха вечер
{a} notices that the sadness has become small. There is music, there is tea for two, and it feels like enough.||{a} забелязва, че тъгата е станала малка. Има музика, има чай за двама и това стига.
Stay on the sofa all evening||Останете на дивана цяла вечер
“Just us,” says {a}. “Just us,” you say.||„Само ние“, казва {a}. „Само ние“, казваш и ти.
Two different dreams||Две различни мечти
{a} and {b} still care about each other, but one question has stood between them for years.||{a} и {b} още държат един на друг, но един въпрос стои между тях от години.
Say goodbye kindly||Сбогувайте се с добро
A long hug at the door. Some stories are good, even when they end.||Дълга прегръдка на вратата. Някои истории са хубави, дори когато свършват.
Try one last time||Опитайте за последен път
You talk until sunrise. This time you both stay.||Говорите до изгрев. Този път оставате и двамата.
You talk until sunrise. Then you both know that it is over.||Говорите до изгрев. После и двамата знаете, че е краят.
{a} asked {b} about children. The answer was yes.||{a} попита {b} за деца. Отговорът беше „да“.
{a} asked {b} about children. The answer was: not now.||{a} попита {b} за деца. Отговорът беше „не сега“.
{a} asked {b} about children. The answer was: never.||{a} попита {b} за деца. Отговорът беше „никога“.
{a} chose to stay together without children.||{a} избра да останат заедно без деца.
{a} made peace with a life for two.||{a} се помири с живота за двама.
Do we want children?||Искаме ли деца?
Ask {a} · Free||Питай {a} · Безплатно
Children: not now||Деца: не сега
Children: never||Деца: никога
{a} has answered||{a} вече отговори
{a} does not want children||{a} не иска деца
Children?||Деца?
Not now…||Не сега…
Never…||Никога…
the question that never goes away||въпросът, който никога не изчезва
Ask {a}||Питай {a}
Sad today: misses {a}.||Днес е тъжен ден: {a} липсва.
Sad today: a broken heart.||Днес е тъжен ден: разбито сърце.
Sad today: a wish that will not come true.||Днес е тъжен ден: едно желание няма да се сбъдне.
Sad today: it has been a hard year.||Днес е тъжен ден: годината е тежка.
Sad today, without knowing why.||Днес е тъжен ден, без ясна причина.
Feels a little better after a long hug.||Малко по-добре след дълга прегръдка.
Happy today, for no reason at all.||Днес е весел ден, просто така.
Happy today: a baby is on the way.||Днес е весел ден: на път е бебе.
Happy today: life is good.||Днес е весел ден: животът е хубав.
In love with {a} and not looking where to go.||Мисли само за {a} и не гледа къде върви.
Angry: still thinking about the quarrel.||Още се сърди заради караницата.
Grumpy today: got out of bed on the wrong side.||Днес е сърдит ден: ставане с левия крак.
Tired: the baby did not sleep.||Умора: бебето не спа.
Tired: it has been a long day.||Умора: денят беше дълъг.
Worried today, and walking up and down.||Днес се тревожи и ходи напред-назад.
Proud: promoted!||Гордост: повишение!
Proud: school is finished.||Гордост: край на училището.
Calm today.||Днес е спокоен ден.
{a} from the {x} looks sad today||Днес {a} от {x!} изглежда тъжно
{a} from the {x} is in love and sees nothing else||{a} от {x!} е на седмото небе от любов
{a} from the {x} is furious today||Днес {a} от {x!} кипи от яд
{a} from the {x} is having a wonderful day||{a} от {x!} има чудесен ден
{a} from the {x} can hardly keep both eyes open||{a} от {x!} едва държи очите си отворени
{a} from the {x} is worried about something||{a} от {x!} се тревожи за нещо
{a} from the {x} is very proud today||Днес {a} от {x!} сияе от гордост
“It is nothing. Thank you for asking.”||„Няма нищо. Благодаря, че питате.“
“Have you seen the sky today? Have you?”||„Видяхте ли небето днес? Видяхте ли го?“
“Not today!”||„Не днес!“
“What a day! What a day!”||„Какъв ден! Какъв ден!“
“Is it Friday yet?”||„Дойде ли вече петък?“
“I had it a minute ago…”||„Преди минута беше у мен…“
“I did it! I really did it!”||„Успях! Наистина успях!“
“We are only talking!”||„Само си говорим!“
“We are not lost!”||„Не сме се изгубили!“
“Three years today!”||„Днес стават три години!“
{a} helped {b} from the {x}.||{a} помогна на {b} от {x!}.
{b} gave {a} a phone number. Look in the Love tab.||{b} даде на {a} телефонен номер. Виж в раздел „Любов“.
{a} helped a stranger on the street.||{a} помогна на непознат човек на улицата.
Happy today: helped somebody on the street.||Днес е весел ден: помогна на някого на улицата.
Home early||По-рано вкъщи
You are home two hours early, and there are two cups on the table. {a} and {b} jump up from the sofa.||Прибираш се два часа по-рано, а на масата има две чаши. {a} и {b} скачат от дивана.
You are home two hours early, and there are two cups on the table. {a} and {b} from the {x} jump up from the sofa.||Прибираш се два часа по-рано, а на масата има две чаши. {a} и {b} от {x!} скачат от дивана.
Two cups on the table, again. {a} and {b} jump up from the sofa. You had promised yourself that you would never stand here again.||Пак две чаши на масата. {a} и {b} скачат от дивана. А беше си обещание: никога повече да не стоиш тук така.
Two cups on the table, again. {a} and {b} from the {x} jump up from the sofa. You had promised yourself that you would never stand here again.||Пак две чаши на масата. {a} и {b} от {x!} скачат от дивана. А беше си обещание: никога повече да не стоиш тук така.
Shout||Викай
Pack a bag||Събери си багажа
One question||Един въпрос
The whole house can hear you. When it is quiet again, {a} says: “I have no excuse. Please give me one more chance.”||Цялата къща те чува. Когато отново става тихо, {a} казва: „Нямам извинение. Моля те, дай ми още един шанс.“
Two sweaters, a toothbrush, and no idea where to go. {a} stands in front of you: “Please do not go. Give me one more chance.”||Два пуловера, четка за зъби и никаква идея накъде. {a} застава пред теб: „Моля те, не си отивай. Дай ми още един шанс.“
You put the keys on the table and look at the wall. “Say something,” whispers {a}. “Shout at me. Anything.”||Оставяш ключовете на масата и гледаш стената. „Кажи нещо“, прошепва {a}. „Викай ми. Каквото и да е.“
Give a second chance||Дай втори шанс
Not tonight||Не тази вечер
Four in the morning||Четири сутринта
Neither of you has slept. {a} says it once more, very quietly: “It is over. I want to stay with you.”||Никой от двама ви не е спал. {a} го казва още веднъж, съвсем тихо: „Свърши се. Искам да остана с теб.“
{a} takes the sofa tonight. It is not forgiveness yet. It is only a door that stays open.||Тази нощ {a} спи на дивана. Това още не е прошка. Само една врата, която остава отворена.
{a} packs one suitcase. The door closes very quietly, and that is the loudest part.||{a} събира един куфар. Вратата се затваря съвсем тихо и точно това се чува най-силно.
{a} gave {b} a second chance.||{a} даде на {b} втори шанс.
{a} found out about {b} and {c}.||{a} разбра за {b} и {c}.
{a} shouts so loudly that the lamp shakes. Then it is quiet, and that is worse.||{a} вика толкова силно, че лампата се клати. После става тихо и това е по-лошо.
{a} packs a bag without a word. Two sweaters, a toothbrush, the photo from the shelf.||{a} събира багаж без дума. Два пуловера, четка за зъби, снимката от рафта.
{a} sits down and says nothing at all. You would rather hear a shout.||{a} сяда и не казва нищо. По-добре да беше вик.
Ask for a second chance||Помоли за втори шанс
{a} shakes the head. “I believe that you are sorry. I just cannot live with it.”||{a} поклаща глава. „Вярвам, че съжаляваш. Просто не мога да живея с това.“
“One,” says {a} after a very long time. “Not two.” Tonight you sleep on the sofa.||„Един“, казва {a} след много дълго време. „Не два.“ Тази нощ спиш на дивана.
Let {a} go||Нека {a} си тръгне
You do not ask for anything. You carry the bag to the door and hold it open.||Не молиш за нищо. Занасяш багажа до вратата и я държиш отворена.
“Where were you?”||„Къде беше?“
You are forty minutes late. {a} is awake, and the light in the kitchen is on.||Закъсняваш с четирийсет минути. {a} не спи и лампата в кухнята свети.
Put the phone on the table||Остави телефона на масата
{a} does not touch it. That you put it there is enough.||{a} не го докосва. Стига, че е на масата.
Come home earlier from now on||Отсега нататък се прибирай по-рано
You are on time the next day, and the day after that, and every day in March.||На другия ден си вкъщи навреме, и на по-другия, и всеки ден през март.
“You have to trust me”||„Трябва да ми вярваш“
{a} nods, but does not look at you.||{a} кима, но не те поглежда.
{a} comes home forty minutes late, with wet hair and an apology.||{a} се прибира с четирийсет минути закъснение, с мокра коса и едно „извинявай“.
Believe it||Повярвай
It was only the tram. This time it really was.||Било е само трамваят. Този път наистина.
Ask three more questions||Задай още три въпроса
{a} answers all of them, slowly, one after the other.||{a} отговаря на всички, бавно, един след друг.
Look at the phone||Погледни телефона
There is nothing there. Only a shopping list and forty photos of you.||Няма нищо. Само списък за пазар и четирийсет твои снимки.
One old message. It was never answered, but it was never deleted.||Едно старо съобщение. Без отговор, но и не е изтрито.
A small beginning||Едно малко начало
You get up at six and make breakfast. It is a little burnt. {a} looks at the plate for a long time.||Ставаш в шест и правиш закуска. Малко е прегоряла. {a} дълго гледа чинията.
Say what you are thankful for||Кажи за какво благодариш
{a} eats everything, even the black part.||{a} изяжда всичко, дори черното.
Just sit down together||Просто седнете заедно
Nobody says anything. It is the best breakfast in a year.||Никой не казва нищо. Това е най-хубавата закуска от година.
{a} gets up at six and makes breakfast. It is a little burnt, and there is a flower next to the plate.||{a} става в шест и прави закуска. Малко е прегоряла, а до чинията има цвете.
Allow yourself to smile||Позволи си да се усмихнеш
It is a very small smile, but {a} sees it.||Усмивката е съвсем малка, но {a} я вижда.
It is still too early||Още е твърде рано
You eat in silence. The flower stays on the table.||Ядете мълчаливо. Цветето остава на масата.
The question is gone||Въпросът го няма
{a} notices that nobody has asked “Where were you?” for months.||{a} забелязва, че от месеци никой не е питал „Къде беше?“.
You notice that you have not asked “Where were you?” for months.||Забелязваш, че от месеци не питаш „Къде беше?“.
Hold hands on the sofa||Хванете се за ръце на дивана
{a} and {b} trust each other again.||{a} и {b} отново си вярват.
It is not like before. In some ways, it is better.||Не е както преди. В някои неща е дори по-хубаво.
It did not come back||Не се върна
{a} has tried for years, but the trust has not come back. Every late tram is still a question.||{a} се опитва от години, но доверието не се връща. Всеки закъснял трамвай още е въпрос.
You have tried for years, but the trust has not come back. Every late tram is still a question.||Опитваш от години, но доверието не се връща. Всеки закъснял трамвай още е въпрос.
You carry the last box down together. It is the kindest thing you have done in years.||Сваляте последния кашон заедно. Това е най-милото нещо, което сте правили от години.
Stay anyway||Останете въпреки това
Some people would leave. You put the kettle on.||Някои биха си тръгнали. Ти слагаш чайника.
Sad today: trust takes time.||Днес е тъжен ден: доверието иска време.
Worried today: trying to make it right again.||Днес е тревожен ден: опит всичко да се поправи.
Trust||Доверие
End it||Сложи край
{a} and {b} have thought about it for a long time. “We found a small flat around the corner. Close enough for soup.”||{a} и {b} дълго мислиха за това. „Намерихме малък апартамент зад ъгъла. Достатъчно близо за супа.“
{a} has thought about it for a long time. “I found a small flat around the corner. Close enough for soup.”||{a} дълго мисли за това. „Намерих малък апартамент зад ъгъла. Достатъчно близо за супа.“
{a} and {b} have thought about it for a long time. “We found a little house by the sea. We have wanted it for thirty years.”||{a} и {b} дълго мислиха за това. „Намерихме малка къща до морето. Мечтаем за нея от трийсет години.“
{a} has thought about it for a long time. “I found a little house by the sea. I have wanted it for thirty years.”||{a} дълго мисли за това. „Намерих малка къща до морето. Мечтая за нея от трийсет години.“
{a} and {b} have thought about it for a long time. “We found a cottage with a garden. The tomatoes are already planned.”||{a} и {b} дълго мислиха за това. „Намерихме къщичка с градина. Доматите вече са планирани.“
{a} has thought about it for a long time. “I found a cottage with a garden. The tomatoes are already planned.”||{a} дълго мисли за това. „Намерих къщичка с градина. Доматите вече са планирани.“
{a} and {b} have thought about it for a long time. “We are moving in with old friends. There will be cards every night.”||{a} и {b} дълго мислиха за това. „Местим се при стари приятели. Всяка вечер ще има карти.“
{a} has thought about it for a long time. “I am moving in with old friends. There will be cards every night.”||{a} дълго мисли за това. „Местя се при стари приятели. Всяка вечер ще има карти.“
{a} and {b} have thought about it for a long time. “We want to go back to where our story started, in {c}.”||{a} и {b} дълго мислиха за това. „Искаме да се върнем там, където започна нашата история: {c}.“
{a} has thought about it for a long time. “I want to go back to where my story started, in {c}.”||{a} дълго мисли за това. „Искам да се върна там, където започна моята история: {c}.“
{a} and {b} have thought about it for a long time. “Somebody still has to make breakfast for the little ones. We are staying.”||{a} и {b} дълго мислиха за това. „Някой все пак трябва да прави закуска на малките. Оставаме.“
{a} has thought about it for a long time. “Somebody still has to make breakfast for the little ones. I am staying.”||{a} дълго мисли за това. „Някой все пак трябва да прави закуска на малките. Оставам.“
{a} and {b} have thought about it for a long time. “You are still so young. We are staying until you know how the boiler works.”||{a} и {b} дълго мислиха за това. „Още си съвсем на прага на живота. Оставаме, докато разбереш как работи бойлерът.“
{a} has thought about it for a long time. “You are still so young. I am staying until you know how the boiler works.”||{a} дълго мисли за това. „Още си съвсем на прага на живота. Оставам, докато разбереш как работи бойлерът.“
{a} and {b} have thought about it for a long time. “We are too old for new stairs. If you will have us, we are staying.”||{a} и {b} дълго мислиха за това. „Не сме вече за нови стълби. Ако ни искаш, оставаме.“
{a} has thought about it for a long time. “I am too old for new stairs. If you will have me, I am staying.”||{a} дълго мисли за това. „Не съм вече за нови стълби. Ако ме искаш, оставам.“
{a} and {b} have thought about it for a long time. “You will need two more pairs of hands with the little ones. We are staying.”||{a} и {b} дълго мислиха за това. „С малките ще ти трябват още два чифта ръце. Оставаме.“
{a} has thought about it for a long time. “You will need one more pair of hands with the little ones. I am staying.”||{a} дълго мисли за това. „С малките ще ти трябва още един чифт ръце. Оставам.“
{a} and {b} have thought about it for a long time. “We would only sit in an empty flat and miss you. We are staying, in the smaller room.”||{a} и {b} дълго мислиха за това. „Само ще седим в празен апартамент и ще ни липсваш. Оставаме, в по-малката стая.“
{a} has thought about it for a long time. “I would only sit in an empty flat and miss you. I am staying, in the smaller room.”||{a} дълго мисли за това. „Само ще седя в празен апартамент и ще ми липсваш. Оставам, в по-малката стая.“
Two suitcases in the hallway||Два куфара в антрето
Help carry the boxes||Помогни с кашоните
A very long hug, three boxes and a plant. “Call us on Sunday.”||Много дълга прегръдка, три кашона и едно цвете. „Обади се в неделя.“
Ask them to stay||Помоли ги да останат
Ask {a} to stay||Нека {a} остане
A long look, a small laugh, and the suitcase goes back under the bed.||Дълъг поглед, тих смях и куфарът се връща под леглото.
“You do not need us in the next room to be loved.” The van is already outside.||„Обичаме те и без да сме в съседната стая.“ Бусът вече чака отвън.
They are staying||Остават
Staying at home||Остава вкъщи
“Good. This is your home, too.”||„Добре. Това е и ваш дом.“
Nothing changes, except who holds the keys. And who pays for the light.||Нищо не се променя, освен у кого са ключовете. И кой плаща тока.
Say that you need some space||Кажи, че ти трябва малко пространство
It is quiet for a moment. Then a nod. “We were young once, too.” There is a small flat around the corner.||За миг е тихо. После кимване. „И ние сме били млади.“ Зад ъгъла има малък апартамент.
“We will be very quiet,” they say, and turn the radio down by one.||„Ще бъдем съвсем тихи“ и радиото намалява с едно деление.
A call on Sunday||Обаждане в неделя
{a} says that everything is fine. But the stairs have become steep, and the evenings long.||{a} казва, че всичко е наред. Но стълбите са станали стръмни, а вечерите дълги.
{a} and {b} say that everything is fine. But the stairs have become steep, and the evenings long.||{a} и {b} казват, че всичко е наред. Но стълбите са станали стръмни, а вечерите дълги.
“Come home. Your room is ready.”||„Ела си вкъщи. Стаята е готова.“
The smaller room gets fresh sheets. The old armchair comes back, too.||По-малката стая е с чисти чаршафи. Старото кресло също се връща.
Visit every Sunday||Ходи на гости всяка неделя
Every Sunday there is soup, and you always go home with too much of it.||Всяка неделя има супа и винаги си тръгваш с прекалено много от нея.
{a} moved out to give the young ones some space.||{a} се изнесе, за да даде пространство на младите.
{a} and {b} moved out to give the young ones some space.||{a} и {b} се изнесоха, за да дадат пространство на младите.
{a} stayed after all.||{a} все пак остана.
{a} and {b} stayed after all.||{a} и {b} все пак останаха.
{a} came back home.||{a} се върна вкъщи.
{a} and {b} came back home.||{a} и {b} се върнаха вкъщи.
Boyfriend||Приятел
Girlfriend||Приятелка
Husband||Съпруг
Wife||Съпруга
Fiancé||Годеник
Fiancée||Годеница
Other people you know||Други познати
Lives with you||Живее с теб
Lives somewhere else||Живее другаде
lives somewhere else||живее другаде
Lives in {x}||Живее в {x}
Married||Женени
Dating||Гаджета
Seeing:||Среща се с:
Your ex-wife||Бившата ти съпруга
Your ex-husband||Бившият ти съпруг
Your ex-girlfriend||Бившата ти приятелка
Your ex-boyfriend||Бившият ти приятел
Your ex||Бивша любов
Somebody at work||Някой от работата
{a} and {b} have the same coffee break at work. Lately it is the best part of the day.||{a} и {b} пият кафе по едно и също време на работа. Напоследък това е най-хубавата част от деня.
Invite {a} over after work||Покани {a} на гости след работа
{a} says yes before the question is finished. Watch the street: you will come home together.||{a} казва „да“ още преди края на въпроса. Гледай улицата: ще се приберете заедно.
Get to know each other first||Първо се опознайте
One more coffee, and then one more. You can find {a} in the Love tab now.||Още едно кафе, а после още едно. Вече ще намериш {a} в раздел „Любов“.
We are only colleagues||Само колеги сме
Some coffee is only coffee.||Понякога кафето е просто кафе.
Somebody from work||Някой от работата
{a} has mentioned {b} from work four times today. And now the question: “May I invite {b} over after work?”||{a} спомена {b} от работата вече четири пъти днес. А сега и въпросът: „Може ли да поканя {b} на гости след работа?“
{a} is out of the door before you can ask anything else. Watch the street: they will come home together.||{a} излиза, преди да успееш да попиташ още нещо. Гледай улицата: ще се приберат заедно.
“Who is {a}?”||„Кой човек е {a}?“
{a} answers eleven questions and turns red at the twelfth. {b} may come.||{a} отговаря на единайсет въпроса и се изчервява на дванайсетия. {b} може да дойде.
{a} nods. The two of them meet at a café instead.||{a} кима. Двамата се срещат в едно кафене.
{a} nods and talks about the weather for the rest of the evening.||{a} кима и до края на вечерта говори за времето.
{a} and {b} are on the way home from work. Watch the street!||{a} и {b} се прибират от работа. Гледай улицата!
{a} and {b} are coming home from work together.||{a} и {b} се прибират заедно от работа.
{a} and {b} met at work. Now they are going out.||{a} и {b} се запознаха на работа. Вече са гаджета.
{a} met {b} at work.||{a} срещна {b} на работа.
from work||от работата
{a} (me)||{a} (аз)
{a} (your fiancé)||{a} (твоят годеник)
{a} (your fiancée)||{a} (твоята годеница)
{a} (your husband)||{a} (твоят съпруг)
{a} (your wife)||{a} (твоята съпруга)
{a} (your boyfriend)||{a} (твоят приятел)
{a} (your girlfriend)||{a} (твоята приятелка)
The Lantern Festival||Фестивалът на фенерите
Celebrate the Lantern Festival||Празнувай Фестивала на фенерите
The Lantern Festival at home||Фестивалът на фенерите вкъщи
Celebrated the Lantern Festival: {x}.||Празник, Фестивалът на фенерите: {x}.
Paper lotus lanterns hang over every street.||Хартиени фенери лотос висят над всяка улица.
At night the whole city glows pink and green.||През нощта целият град свети в розово и зелено.
Fold a lotus lantern||Сгънете фенер лотос
Walk in the lantern parade||Вървете в парада с фенери
Drink tea in the temple garden||Пийте чай в градината на храма
Dano||Дано
Celebrate Dano||Празнувай Дано
Dano at home||Дано вкъщи
Celebrated Dano: {x}.||Празник, Дано: {x}.
The start of summer: swings, fans and cool drinks.||Началото на лятото: люлки, ветрила и студени напитки.
Everyone goes home with a new fan for the hot days.||Всички се прибират с ново ветрило за горещите дни.
Fly high on the big swing||Полети високо на голямата люлка
Paint fans for everyone||Нарисувайте ветрила за всички
Cook green rice cakes||Сгответе зелени оризови сладки
Seollal||Соллал
Celebrate Seollal||Празнувай Соллал
Seollal at home||Соллал вкъщи
Celebrated Seollal: {x}.||Празник, Соллал: {x}.
The Lunar New Year. Everybody gets one year older today.||Лунната Нова година. Днес всички стават с година по-големи.
Without a bowl of soup nobody turns one year older.||Без купа супа никой не става с година по-голям.
Eat rice cake soup together||Хапнете заедно супа с оризови сладки
Bow to the grandparents||Поклонете се на баба и дядо
Play yut on the floor||Играйте ют на пода
Hanami||Ханами
Celebrate Hanami||Празнувай Ханами
Hanami at home||Ханами вкъщи
Celebrated Hanami: {x}.||Празник, Ханами: {x}.
The cherry trees are in flower, but only for a week.||Вишните цъфтят, но само за една седмица.
Petals land in the tea. Nobody takes them out.||Листенца падат в чая. Никой не ги вади.
Picnic under the cherry trees||Пикник под цъфналите вишни
Write a poem about petals||Напишете стих за листенцата
Make pink rice cakes||Направете розови оризови сладки
Tanabata||Танабата
Celebrate Tanabata||Празнувай Танабата
Tanabata at home||Танабата вкъщи
Celebrated Tanabata: {x}.||Празник, Танабата: {x}.
Two stars meet tonight. Wishes hang on the bamboo.||Тази нощ две звезди се срещат. Желания висят на бамбука.
The wind reads every wish first.||Вятърът пръв прочита всяко желание.
Hang a wish on the bamboo||Закачете желание на бамбука
Cut paper stars||Изрежете хартиени звезди
Go to the summer fair in a yukata||Идете на летния панаир с юката
Moon Viewing||Гледането на луната
Celebrate Moon Viewing||Празнувай Гледането на луната
Moon Viewing at home||Гледането на луната вкъщи
Celebrated Moon Viewing: {x}.||Празник, Гледането на луната: {x}.
The autumn moon is as round as a plate.||Есенната луна е кръгла като чиния.
Somebody sees a rabbit in the moon. Then everybody does.||Някой вижда заек на луната. После го виждат всички.
Stack rice dumplings||Подредете оризови топчета
Watch the moon in silence||Гледайте луната в тишина
Invite friends for tea||Поканете приятели на чай
New Year||Нова година
Celebrate New Year||Празнувай Нова година
New Year at home||Нова година вкъщи
Celebrated New Year: {x}.||Празник, Нова година: {x}.
The house is clean and the first sunrise is close.||Къщата е чиста и първият изгрев наближава.
The bell rings one hundred and eight times. You count along.||Камбаната бие сто и осем пъти. Вие броите с нея.
Watch the first sunrise||Посрещнете първия изгрев
Pound rice for mochi||Чукайте ориз за мочи
Fill the lacquer boxes with treats||Напълнете лакираните кутии с лакомства
The Kite Festival||Празникът на хвърчилата
Celebrate the Kite Festival||Празнувай Празника на хвърчилата
The Kite Festival at home||Празникът на хвърчилата вкъщи
Celebrated the Kite Festival: {x}.||Празник, Празникът на хвърчилата: {x}.
A spring wind blows, and the sky is full of dragons.||Духа пролетен вятър и небето е пълно с дракони.
One dragon got away. It is still flying somewhere.||Един дракон избяга. Още лети някъде.
Fly the longest kite||Пуснете най-дългото хвърчило
Make green dumplings||Направете зелени кнедли
Walk among the first flowers||Разходете се сред първите цветя
The Dragon Boat Festival||Празникът на драконовите лодки
Celebrate the Dragon Boat Festival||Празнувай Празника на драконовите лодки
The Dragon Boat Festival at home||Празникът на драконовите лодки вкъщи
Celebrated the Dragon Boat Festival: {x}.||Празник, Празникът на драконовите лодки: {x}.
Drums on the river, and rice wrapped in leaves.||Барабани по реката и ориз, увит в листа.
Your boat comes in second. The drummer still smiles.||Лодката ви е втора. Барабанчикът пак се усмихва.
Row in the dragon boat||Гребете в драконовата лодка
Wrap rice in bamboo leaves||Увийте ориз в бамбукови листа
Cheer from the best seats||Викайте от най-добрите места
The Mid-Autumn Festival||Празникът на средата на есента
Celebrate the Mid-Autumn Festival||Празнувай Празника на средата на есента
The Mid-Autumn Festival at home||Празникът на средата на есента вкъщи
Celebrated the Mid-Autumn Festival: {x}.||Празник, Празникът на средата на есента: {x}.
Mooncakes on the table, the full moon at the window.||Лунни сладки на масата, пълна луна на прозореца.
Far away, somebody looks at the same moon.||Някъде далеч някой гледа същата луна.
Bake mooncakes||Изпечете лунни сладки
Carry lanterns through the park||Носете фенери из парка
Host a dinner under the moon||Направете вечеря под луната
The Spring Festival||Пролетният фестивал
Celebrate the Spring Festival||Празнувай Пролетния фестивал
The Spring Festival at home||Пролетният фестивал вкъщи
Celebrated the Spring Festival: {x}.||Празник, Пролетният фестивал: {x}.
The new year begins: red paper, dumplings and firecrackers.||Новата година започва: червена хартия, кнедли и фойерверки.
The lion bows at your door. That means luck.||Лъвът се покланя пред вратата ви. Това е на късмет.
Make dumplings until midnight||Правете кнедли до полунощ
Give red envelopes||Раздайте червени пликове
Watch the lion dance||Гледайте танца на лъва
Ferragosto||Ферагосто
Celebrate Ferragosto||Празнувай Ферагосто
Ferragosto at home||Ферагосто вкъщи
Celebrated Ferragosto: {x}.||Празник, Ферагосто: {x}.
The city is empty and everybody is at the beach.||Градът е празен и всички са на плаж.
Sand in the shoes, salt in the hair, and nobody wants to leave.||Пясък в обувките, сол в косата и никой не иска да си тръгва.
Spend the day by the sea||Прекарайте деня край морето
Eat watermelon in the shade||Яжте диня на сянка
Watch the fireworks over the water||Гледайте фойерверките над водата
The Grape Harvest||Гроздоберът
Celebrate the Grape Harvest||Празнувай Гроздобера
The Grape Harvest at home||Гроздоберът вкъщи
Celebrated the Grape Harvest: {x}.||Празник, Гроздоберът: {x}.
Baskets full of grapes, and purple feet.||Пълни кошници с грозде и лилави крака.
Your feet stay purple until Tuesday.||Краката ви остават лилави до вторник.
Stamp the grapes||Мачкайте гроздето с крака
Set a long table outside||Сложете дълга маса навън
Roast chestnuts||Изпечете кестени
Baba Marta||Баба Марта
Celebrate Baba Marta||Празнувай Баба Марта
Baba Marta at home||Баба Марта вкъщи
Celebrated Baba Marta: {x}.||Празник, Баба Марта: {x}.
Red and white threads on every wrist. Winter is over.||Червени и бели конци на всяка ръка. Зимата свърши.
The first stork flies over the roof. Now you can tie the threads on a tree.||Първият щъркел прелита над покрива. Вече можете да вържете мартениците на дърво.
Twist martenitsas together||Усучете мартеници заедно
Give one to the whole street||Подарете на цялата улица
Look for the first stork||Търсете първия щъркел
The Pepper Roast||Печенето на чушки
Celebrate the Pepper Roast||Празнувай Печенето на чушки
The Pepper Roast at home||Печенето на чушки вкъщи
Celebrated the Pepper Roast: {x}.||Празник, Печенето на чушки: {x}.
The whole street smells of roasted peppers.||Цялата улица мирише на печени чушки.
Forty jars stand in a row. The last one is already empty.||Четиридесет буркана стоят в редица. Последният вече е празен.
Roast peppers and fill the jars||Опечете чушки и напълнете бурканите
Stir the lyutenitsa for hours||Бъркайте лютеницата с часове
Taste from every neighbour||Опитайте от всеки съсед
Maslenitsa||Масленица
Celebrate Maslenitsa||Празнувай Масленица
Maslenitsa at home||Масленица вкъщи
Celebrated Maslenitsa: {x}.||Празник, Масленица: {x}.
A whole week of pancakes to chase the winter away.||Цяла седмица палачинки, за да прогоним зимата.
Everybody forgives everybody. Then there are more pancakes.||Всеки прощава на всекиго. После има още палачинки.
Bake a tower of pancakes||Изпечете кула от палачинки
Ride a sleigh with bells||Возете се на шейна със звънчета
Sing by the big fire||Пейте край големия огън
Ivan Kupala Night||Нощта на Иван Купала
Celebrate Ivan Kupala Night||Празнувай Нощта на Иван Купала
Ivan Kupala Night at home||Нощта на Иван Купала вкъщи
Celebrated Ivan Kupala Night: {x}.||Празник, Нощта на Иван Купала: {x}.
Flower wreaths float down the river tonight.||Тази нощ венци от цветя плават по реката.
Two wreaths float side by side until the bend.||Два венеца плават един до друг чак до завоя.
Jump over the fire hand in hand||Прескочете огъня ръка за ръка
Weave wreaths for the river||Изплетете венци за реката
Look for the fern flower||Търсете цвета на папратта
The Mushroom Days||Дните на гъбите
Celebrate the Mushroom Days||Празнувай Дните на гъбите
The Mushroom Days at home||Дните на гъбите вкъщи
Celebrated the Mushroom Days: {x}.||Празник, Дните на гъбите: {x}.
Mist in the birch forest, and baskets by the door.||Мъгла в брезовата гора и кошници до вратата.
The best place stays a family secret.||Най-доброто място остава семейна тайна.
Go to the forest at dawn||Идете в гората призори
Fill jars for the winter||Напълнете буркани за зимата
Bake a huge pie for guests||Изпечете огромен пай за гости
A big tree, tangerines and a clock that strikes twelve.||Голяма елха, мандарини и часовник, който бие дванайсет.
Twelve strikes, one wish, and the whole table cheers.||Дванайсет удара, едно желание и цялата маса ликува.
Write a wish at midnight||Напишете желание в полунощ
The Fourth of July||Четвърти юли
Celebrate the Fourth of July||Празнувай Четвърти юли
The Fourth of July at home||Четвърти юли вкъщи
Celebrated the Fourth of July: {x}.||Празник, Четвърти юли: {x}.
Flags on every porch and a parade down the street.||Знамена на всяка веранда и парад по улицата.
The last firework is always the loudest.||Последният фойерверк винаги е най-шумен.
Grill for the whole street||Скара за цялата улица
March in the parade||Марширувайте в парада
Watch the fireworks from the lawn||Гледайте фойерверките от моравата
Sant Jordi||Сант Жорди
Celebrate Sant Jordi||Празнувай Сант Жорди
Sant Jordi at home||Сант Жорди вкъщи
Celebrated Sant Jordi: {x}.||Празник, Сант Жорди: {x}.
A rose and a book for everyone you love.||Роза и книга за всеки, когото обичаш.
The dragon loses again, and the roses win.||Драконът пак губи, а розите печелят.
Give roses and books||Подарете рози и книги
Read to each other all evening||Четете си цяла вечер
Fold paper roses||Сгънете хартиени рози
Sant Joan||Сант Жуан
Celebrate Sant Joan||Празнувай Сант Жуан
Sant Joan at home||Сант Жуан вкъщи
Celebrated Sant Joan: {x}.||Празник, Сант Жуан: {x}.
The shortest night: fires on the beach until dawn.||Най-късата нощ: огньове на плажа до зори.
The sea is warm, and nobody has slept.||Морето е топло и никой не е спал.
Jump over the waves at midnight||Прескачайте вълните в полунощ
Share a sweet coca||Споделете сладка кока
Dance on the beach until sunrise||Танцувайте на плажа до изгрев
La Mercè||Ла Мерсе
Celebrate La Mercè||Празнувай Ла Мерсе
La Mercè at home||Ла Мерсе вкъщи
Celebrated La Mercè: {x}.||Празник, Ла Мерсе: {x}.
Giants dance in the square and people build towers of people.||Великани танцуват на площада, а хората строят кули от хора.
The smallest child waves from the very top.||Най-малкото дете маха от самия връх.
Stand in the human tower||Застанете в човешката кула
Follow the paper giants||Вървете след хартиените великани
Watch the music fountains||Гледайте музикалните фонтани
The Three Kings||Тримата крале
Celebrate the Three Kings||Празнувай Тримата крале
The Three Kings at home||Тримата крале вкъщи
Celebrated the Three Kings: {x}.||Празник, Тримата крале: {x}.
Sweets rain from the parade, and shoes wait by the window.||От парада валят бонбони, а обувки чакат до прозореца.
Whoever finds the bean pays for the next cake.||Който намери зрънцето, плаща следващата питка.
Catch sweets at the parade||Ловете бонбони на парада
Bake the ring cake with a surprise||Изпечете кръгла питка с изненада
Hide presents in the shoes||Скрийте подаръци в обувките
Sham el-Nessim||Шам ел-Несим
Celebrate Sham el-Nessim||Празнувай Шам ел-Несим
Sham el-Nessim at home||Шам ел-Несим вкъщи
Celebrated Sham el-Nessim: {x}.||Празник, Шам ел-Несим: {x}.
The first spring breeze, and everybody eats outside.||Първият пролетен вятър и всички ядат навън.
The fish is very salty and the tea is very sweet.||Рибата е много солена, а чаят е много сладък.
Picnic by the Nile||Пикник край Нил
Colour eggs together||Боядисайте яйца заедно
Take a boat with a white sail||Качете се на лодка с бяло платно
The Flood of the Nile||Прииждането на Нил
Celebrate the Flood of the Nile||Празнувай Прииждането на Нил
The Flood of the Nile at home||Прииждането на Нил вкъщи
Celebrated the Flood of the Nile: {x}.||Празник, Прииждането на Нил: {x}.
An old summer festival for the river that gives life.||Стар летен празник за реката, която дава живот.
The river carries the flowers all the way to the sea.||Реката носи цветята чак до морето.
Throw flowers into the river||Хвърлете цветя в реката
Sing on the riverbank||Пейте на брега
Row to the other side||Гребете до другия бряг
The Date Harvest||Беритбата на фурми
Celebrate the Date Harvest||Празнувай Беритбата на фурми
The Date Harvest at home||Беритбата на фурми вкъщи
Celebrated the Date Harvest: {x}.||Празник, Беритбата на фурми: {x}.
The palms are heavy and the baskets are sweet.||Палмите са натежали, а кошниците са сладки.
Everybody has sticky fingers and nobody is sorry.||Пръстите на всички лепнат и никой не съжалява.
Climb a palm for the best dates||Качете се на палма за най-хубавите фурми
Bake date biscuits||Изпечете бисквити с фурми
Invite the neighbours for tea||Поканете съседите на чай
Lights along the Nile and music on every boat.||Светлини по Нил и музика на всяка лодка.
At midnight all the boats blow their horns at once.||В полунощ всички лодки надуват сирени едновременно.
Dance on a river boat||Танцувайте на речно корабче
Light coloured lanterns||Запалете цветни фенери
Count down on the roof||Отбройте секундите на покрива
The Whale Days||Дните на китовете
Celebrate the Whale Days||Празнувай Дните на китовете
The Whale Days at home||Дните на китовете вкъщи
Celebrated the Whale Days: {x}.||Празник, Дните на китовете: {x}.
The whales are back in the bay with their little ones.||Китовете се върнаха в залива с малките си.
One whale waves with its tail. You wave back.||Един кит маха с опашка. Вие му махате.
Count whales from the cliff||Бройте китове от скалата
Take the small boat out||Излезте с малката лодка
Cook fish soup for everyone||Сгответе рибена супа за всички
The Big Braai||Голямото браай
Celebrate the Big Braai||Празнувай Голямото браай
The Big Braai at home||Голямото браай вкъщи
Celebrated the Big Braai: {x}.||Празник, Голямото браай: {x}.
Smoke, music and the whole street around one fire.||Дим, музика и цялата улица около един огън.
The fire is out long after midnight. The talking is not.||Огънят угасва дълго след полунощ. Разговорите не.
Light the fire||Запалете огъня
Dance in the street||Танцувайте на улицата
Tell stories in many languages||Разказвайте истории на много езици
The Cape Carnival||Карнавалът в Кейптаун
Celebrate the Cape Carnival||Празнувай Карнавала в Кейптаун
The Cape Carnival at home||Карнавалът в Кейптаун вкъщи
Celebrated the Cape Carnival: {x}.||Празник, Карнавалът в Кейптаун: {x}.
Summer, shiny suits, banjos and bright umbrellas.||Лято, лъскави костюми, банджо и пъстри чадъри.
The song is in your head until March.||Песента е в главата ви чак до март.
March with the band||Марширувайте с оркестъра
Sew a shiny suit||Ушийте лъскав костюм
Sing along all night||Пейте цяла нощ
Tafsut||Тафсут
Celebrate Tafsut||Празнувай Тафсут
Tafsut at home||Тафсут вкъщи
Celebrated Tafsut: {x}.||Празник, Тафсут: {x}.
The mountains turn green and spring is welcomed with flowers.||Планините се раззеленяват и пролетта се посреща с цветя.
The youngest one falls asleep in the grass.||Най-малкото заспива в тревата.
Walk into the hills with the children||Разходете се с децата по хълмовете
Cook couscous with spring vegetables||Сгответе кускус с пролетни зеленчуци
Put flowers in everybody’s hair||Сложете цветя в косите на всички
The Night by the Sea||Нощта край морето
Celebrate the Night by the Sea||Празнувай Нощта край морето
The Night by the Sea at home||Нощта край морето вкъщи
Celebrated the Night by the Sea: {x}.||Празник, Нощта край морето: {x}.
Music on the white terraces until morning.||Музика по белите тераси до сутринта.
The lighthouse winks at you.||Фарът ви намига.
Swim in the evening||Плувайте вечерта
Grill sardines on the terrace||Изпечете сардини на терасата
Sing old songs together||Пейте заедно стари песни
Yennayer||Йенаер
Celebrate Yennayer||Празнувай Йенаер
Yennayer at home||Йенаер вкъщи
Celebrated Yennayer: {x}.||Празник, Йенаер: {x}.
The Amazigh New Year. A big dinner brings a good year.||Амазигската Нова година. Голяма вечеря носи добра година.
All the pots are empty. That is the best sign.||Всички тенджери са празни. Това е най-добрият знак.
Cook a couscous for everyone||Сгответе кускус за всички
Shower the youngest with sweets||Обсипете най-малкото с бонбони
Tell the old stories||Разказвайте старите истории
The Rose Festival||Празникът на розите
Celebrate the Rose Festival||Празнувай Празника на розите
The Rose Festival at home||Празникът на розите вкъщи
Celebrated the Rose Festival: {x}.||Празник, Празникът на розите: {x}.
The valley smells of roses from morning to night.||Долината мирише на рози от сутрин до вечер.
There are petals in every pocket for weeks.||Седмици наред има листенца във всеки джоб.
Pick roses at sunrise||Берете рози по изгрев
Make rose water||Направете розова вода
Dance behind the flower cart||Танцувайте след количката с цветя
The Cherry Festival||Празникът на черешите
Celebrate the Cherry Festival||Празнувай Празника на черешите
The Cherry Festival at home||Празникът на черешите вкъщи
Celebrated the Cherry Festival: {x}.||Празник, Празникът на черешите: {x}.
Cherries in every basket and drums in the street.||Череши във всяка кошница и барабани по улицата.
The cherry stones fly further than anyone expected.||Черешовите костилки летят по-далеч, отколкото някой очаква.
Dance to the drums||Танцувайте на барабаните
Bake a cherry cake||Изпечете черешов сладкиш
Share a tagine with the street||Споделете тажин с улицата
Take my families to the app||Пренеси семействата ми в приложението
Copies them as one code||Копира ги като един код
Bring my families here||Доведи семействата ми тук
Paste the code from Claude||Постави кода от Claude
Copy my families||Копирай семействата ми
One code, good as a backup||Един код, става и за резервно копие
Take my families along||Вземи семействата със себе си
This code holds all your households. Copy it and paste it in the app.||Този код съдържа всичките ти домакинства. Копирай го и го постави в приложението.
Copy the code||Копирай кода
Code||Код
Copied! Now open the app and paste it there.||Копирано! Сега отвори приложението и го постави там.
Hold your finger on the code, choose Select all, then Copy.||Задръж пръст върху кода, избери „Избиране на всичко“ и после „Копиране“.
One moment…||Един момент…
Ready. Tap “Copy the code”.||Готово. Натисни „Копирай кода“.
That did not work. Please try again.||Не се получи. Моля, опитай пак.
This code is not complete. Please copy it again.||Кодът не е пълен. Моля, копирай го отново.
Hold your finger in the box and choose Paste.||Задръж пръст в полето и избери „Поставяне“.
Copy the code in Claude first: Story, Settings, “Take my families to the app”. Families already here stay, unless the code has a newer version.||Първо копирай кода в Claude: История, Настройки, „Пренеси семействата ми в приложението“. Семействата, които вече са тук, остават, освен ако в кода има по-нова версия.
Bring them||Доведи ги
Only a part of the code arrived. Phones sometimes cut long texts. Please use the file.||Пристигна само част от кода. Телефоните понякога режат дълги текстове. Моля, използвай файла.
This is not the code of your families.||Това не е кодът на семействата ти.
Choose the file with your families, or paste the code. Families already here stay, unless the new ones are more recent.||Избери файла със семействата си или постави кода. Семействата, които вече са тук, остават, освен ако новите са по-скорошни.
Choose the file||Избери файла
Paste the code||Постави кода
Save as a file||Запази като файл
Saved in your downloads.||Запазено е в изтеглените файлове.
With the file or the code from Claude||С файла или кода от Claude
As a file or a code, good as a backup||Като файл или код, става и за резервно копие
Seoul, South Korea||Сеул, Южна Корея
Tokyo, Japan||Токио, Япония
Beijing, China||Пекин, Китай
Rome, Italy||Рим, Италия
Sofia, Bulgaria||София, България
Moscow, Russia||Москва, Русия
Washington, United States||Вашингтон, САЩ
Madrid, Spain||Мадрид, Испания
Cairo, Egypt||Кайро, Египет
Cape Town, South Africa||Кейптаун, Южна Африка
Algiers, Algeria||Алжир, Алжир
Rabat, Morocco||Рабат, Мароко
Evening together||Вечер заедно
{a} and {b} from the {x} are going out.||{a} и {b} от {x!} ходят заедно.
{a} and {b} are going out.||{a} и {b} ходят заедно.
{a} is blushing||{a} се изчервява
{a} studies the ceiling and asks whether {b} may come over on Friday. Just for homework.||{a} гледа в тавана и пита дали {b} може да дойде в петък. Само за домашните.
{a} would like you to meet {b}. Properly, with plates and everything.||{a} иска да те запознае с {b}. Както си трябва, с чинии и всичко останало.
Of course, bring {a} home||Разбира се, нека {a} дойде
{a} arrives with flowers for the table and very clean shoes.||{a} пристига с цветя за масата и много чисти обувки.
Ask a hundred questions||Задай сто въпроса
{a} answers ninety-eight of them. {b} hides behind the fridge door.||{a} отговаря на деветдесет и осем от тях. {b} се крие зад вратата на хладилника.
Homework first||Първо домашните
Maybe next month||Може би другия месец
{a} sighs so loudly that the neighbours hear it.||{a} въздиша толкова силно, че и съседите чуват.
A broken heart||Разбито сърце
It is over between {a} and {b}. The music behind the door is very slow and very loud.||Между {a} и {b} всичко свърши. Музиката зад вратата е много бавна и много силна.
Ice cream and a long talk||Сладолед и дълъг разговор
Two spoons, one tub. By midnight {a} laughs again.||Две лъжички, една кутия. До полунощ {a} пак се смее.
Tell about your own first love||Разкажи за твоята първа любов
{a} cannot believe you were ever that silly. It helps.||{a} не може да повярва, че и ти си правил[h:/а] такива глупости. Помага.
Give {a} some space||Остави {a} на спокойствие
You leave a sandwich at the door. The plate comes back empty.||Оставяш сандвич пред вратата. Чинията се връща празна.
seeing {a}||ходи с {a}
Invite {a} over||Покани {a} вкъщи
Homework and music||Домашни и музика
Affection +{n}||Обич +{n}
{a} comes to visit {b}||{a} идва на гости. Домакин: {b}
{a} comes to dinner||{a} идва на вечеря
family closeness||близост
{a} is cooking tonight||Тази вечер готви {a}
{a} from the {x} comes to dinner||{a} от {x!} идва на вечеря
A long dinner, a good film and an early night||Дълга вечеря, хубав филм и ранно лягане
You knock on the wall with a broom. Somebody knocks back.||Чукаш по стената с метла. Някой чука в отговор.
Close||Затвори
A cup of sugar||Чаша захар
{a} from the {x} stands at the door with an empty cup.||{a} от {x!} стои на вратата с празна чаша.
Fill it to the top||Напълни я догоре
You also get an update on everyone’s knees.||Получаваш и подробности за коленете на целия вход.
Add a slice of cake||Добави и парче торта
{a} stays for an hour. The cup is forgotten.||{a} остава цял час. Чашата е забравена.
Pretend nobody is home||Прави се, че няма никого
You stand very still. {a} can see your feet under the door.||Стоиш съвсем неподвижно. {a} вижда краката ти под вратата.
The sugar that never came back||Захарта, която не се върна
It has been a year. {a} from the {x} has your favourite cup, too.||Мина година. {a} от {x!} държи и любимата ти чаша.
Ask with a smile||Попитай с усмивка
The cup comes back, washed and full of biscuits.||Чашата се връща измита и пълна с бисквити.
Let it go||Остави го
It is only a cup.||Това е само една чаша.
Leave a note on the lift||Залепи бележка на асансьора
Now the whole building discusses the cup.||Сега целият вход обсъжда чашата.
Music through the wall||Музика през стената
{a} from the {x} has discovered the drums.||{a} от {x!} откри барабаните.
Go over and dance||Отиди и танцувай
By midnight half the building is there.||До полунощ половината вход е там.
Knock with a broom||Почукай с метла
The drums answer.||Барабаните отговарят.
Buy earplugs (10)||Купи тапи за уши (10)
You sleep like a stone.||Спиш като камък.
Gossip on the stairs||Клюки по стълбите
Two neighbours whisper about {a} from the {x} and wave you closer.||Двама съседи си шушукат за {a} от {x!} и ти махат да се приближиш.
Listen carefully||Слушай внимателно
You now know everything, and some of it is even true.||Вече знаеш всичко, а част от него дори е вярно.
Say something kind instead||Кажи нещо мило
It reaches {a} by lunchtime.||До обяд стига до {a}.
Dinner for the whole building||Вечеря за целия вход
Three floors, one long table in the courtyard. Someone has to organise it.||Три етажа, една дълга маса на двора. Някой трябва да я организира.
Host it (45)||Организирай я (45)
Eleven salads, four grandmothers and one song that never ends.||Единайсет салати, четири баби и едно хоро, което не свършва.
Bring a salad||Занеси салата
Yours is gone first.||Твоята свършва първа.
You can hear the laughing from here.||Смехът се чува чак оттук.
A ball through the window||Топка през прозореца
Your children and the ones from the {x} stand very close together and say nothing.||Твоите деца и децата от {x!} стоят плътно едно до друго и мълчат.
Split the bill (40)||Разделете сметката (40)
The children sweep up together and ask for ice cream.||Децата метат заедно и искат сладолед.
It was clearly their ball||Топката явно беше тяхна
The children are friends again by evening. The parents are not.||До вечерта децата пак са приятели. Родителите не са.
Spare keys||Резервни ключове
The family from the {x} is away for two weeks. Will you water the plants?||Семейството от {x!} заминава за две седмици. Ще поливаш ли цветята?
Of course||Разбира се
They bring back cheese, a magnet and 25 coins’ worth of thanks.||Носят ти сирене, магнитче и благодарност за 25 монети.
Water them, and look around||Полей ги и се поогледай
They have a much better sofa than you.||Диванът им е много по-хубав от твоя.
Say you are busy||Кажи, че нямаш време
The ficus does not survive.||Фикусът не оцелява.
Enough is enough||Стига толкова
You meet {a} from the {x} in the lift. Neither of you remembers how the quarrel began.||Засичаш се с {a} от {x!} в асансьора. Никой не помни как започна кавгата.
Offer your hand||Подай ръка
By the third floor you are both laughing.||До третия етаж вече и двамата се смеете.
Stare at the ceiling||Гледай в тавана
It is the longest lift ride of your life.||Това е най-дългото возене в асансьор в живота ти.
{a} from the {x} drops by for coffee||{a} от {x!} идва на кафе
{a} from the {x} comes to play||{a} от {x!} идва да играе
{a} from the {x} is at the door, furious. Tap to calm things down.||{a} от {x!} вика на вратата. Докосни, за да успокоиш нещата.
You listen, nod and offer a biscuit. It works.||Слушаш, кимаш и предлагаш бисквита. Действа.
You say sorry about the noise. They say sorry about the shouting.||Извиняваш се за шума. Отсреща се извиняват за викането.
`;

const EXACT = new Map(), PATTERNS = [], cache = new Map();
const KIND = { a: '([^.!?:·“”]+?)', b: '([^.!?:·“”]+?)', c: '([^.!?:·“”]+?)', x: '((?:(?![.!?…]\\s).)+?)', y: '((?:(?![.!?…]\\s).)+?)', z: '(.+)', n: '(-?\\d+)', m: '(-?\\d+)', k: '(-?\\d+)' };
for (const line of TEXT.split('\n')) {
  const cut = line.indexOf('||'); if (cut < 1) continue;
  const en = line.slice(0, cut), bg = line.slice(cut + 2);
  if (!/\{\w\}/.test(en)) { if (!EXACT.has(en)) EXACT.set(en, bg); continue; }
  const keys = [];
  const src = en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\\\{(\w)\\\}/g, (_, k) => { keys.push(k); return KIND[k]; });
  PATTERNS.push({ re: new RegExp('^' + src + '$'), keys, bg, size: en.replace(/\{\w\}/g, '').length });
}
PATTERNS.sort((p, q) => q.size - p.size); /* the most specific wording wins */

/* gender of a name: the known lists first, then the people in the game */
function female(name) {
  const w = String(name).trim().split(' ')[0];
  if (FEM.has(w)) return true; if (MAL.has(w)) return false;
  const p = typeof S !== 'undefined' && S && Object.values(S.people).find(q => q.name === w);
  return p ? p.sex === 'f' : /[аяa]$/.test(w);
}
function trName(s) {
  const w = s.split(' ').map(t => NAMES[t] || t);
  if (w.length === 2 && /[А-Яа-я]/.test(w[1])) {
    if (female(s)) { if (/(ов|ев|ин)$/.test(w[1])) w[1] += 'а'; else if (/ски$/.test(w[1])) w[1] = w[1].replace(/и$/, 'а'); }
    else w[1] = w[1].replace(/(ов|ев|ин)а$/, '$1').replace(/ска$/, 'ски');
  }
  return w.join(' ');
}
const plural = s => { const t = trName(s); return /(ов|ев|ин)а?$/.test(t) ? t.replace(/а$/, '') + 'и' : t; };
const known = s => EXACT.get(s) ?? pattern(s);
function pattern(s) {
  for (const p of PATTERNS) {
    const m = p.re.exec(s); if (!m) continue;
    const raw = {}; p.keys.forEach((k, i) => raw[k] = m[i + 1]);
    return p.bg
      .replace(/\[(\w):([^/\]]*)\/([^\]]*)\]/g, (_, k, he, she) => (k === 'h' ? typeof H === 'function' && S && H()?.sex === 'f' : female(raw[k])) ? she : he)
      .replace(/\{(\w)([+!]?)\}/g, (_, k, pl) => pl === '!' ? DEF[raw[k]] ?? tr(raw[k]) : pl ? plural(raw[k]) : /[nmk]/.test(k) ? raw[k] : tr(raw[k]));
  }
}
const DEF = { 'top floor': 'последния етаж', 'middle floor': 'средния етаж', 'ground floor': 'партера' };
const low = s => s.charAt(0).toLowerCase() + s.slice(1), up = s => s.charAt(0).toUpperCase() + s.slice(1);
const miss = new Set();
function work(s) {
  const direct = EXACT.get(s); if (direct != null) return direct;
  if (s.includes(' · ')) return s.split(' · ').map(tr).join(' · ');
  if (/^(\?|[a-z ]+)(, (\?|[a-z ]+))+$/.test(s)) return s.split(', ').map(q => lookup(q) ?? q).join(', ');
  const hit = pattern(s); if (hit != null) return hit;
  /* several sentences glued together: match the longest known run each time */
  const parts = s.match(/[^.!?…]+(?:[.!?…]+[”"’)]?|$)\s*/g) || [s];
  if (parts.length > 1) {
    const out = []; let any = false;
    for (let i = 0; i < parts.length;) {
      let done = false;
      for (let j = Math.min(parts.length, i + 6); j > i; j--) {
        const t = parts.slice(i, j).join('').trim(), k = known(t);
        if (k != null) { out.push(k); i = j; done = any = true; break; }
      }
      if (!done) { out.push(plain(parts[i].trim())); i++; }
    }
    if (any) return out.join(' ');
  }
  if (/^[^.!?]+$/.test(s)) {
    for (const [sep, join] of [[', ', ', '], [' and ', ' и ']]) if (s.includes(sep)) { const l = s.split(sep), t = l.map(q => lookup(q)); if (t.every(q => q != null)) return t.join(join); }
  }
  return lookup(s) ?? plain(s);
}
/* one word or phrase, in either letter case, or a name */
function lookup(s) {
  if (!/[A-Za-zА-Яа-я]/.test(s)) return s;
  const k = known(s); if (k != null) return k;
  const u = EXACT.get(up(s)); if (u != null) return low(u);
  const n = s.replace(/ \(\d+\)$/, ''); if (n.split(' ').every(w => NAMES[w] || /^[А-Яа-я-]+$/.test(w))) return trName(n) + s.slice(n.length);
}
/* last resort: keep the text, but write the names we know in Cyrillic */
function plain(s) {
  const t = s.replace(/[A-Z][a-z]+(?: [A-Z][a-z]+)?/g, w => w.split(' ').every(q => NAMES[q]) ? trName(w) : w.split(' ').map(q => NAMES[q] || q).join(' '));
  if (/[A-Za-z]{2,}/.test(t)) miss.add(t);
  return t;
}
function tr(s) {
  if (!s || !/[A-Za-z]/.test(s) && !/[А-Я][а-я]+ [А-Я][а-я]+/.test(s)) return s;
  const key = (typeof S !== 'undefined' && S ? S.head + '|' : '') + s; let r = cache.get(key);
  if (r == null) { const core = s.trim(); r = s.replace(core, () => work(core)); if (cache.size > 4000) cache.clear(); cache.set(key, r); }
  return r;
}
/* going back to English: names saved in Cyrillic return to Latin letters */
const back = s => /[А-Яа-я]/.test(s) ? s.replace(/[А-Яа-я]+/g, w => BACK[w] || BACK[w.replace(/а$/, '')] || w) : s;
window.BG = { tr, back, name: trName, miss };
})();
