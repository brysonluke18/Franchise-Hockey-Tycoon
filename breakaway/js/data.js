/* Franchise Hockey Tycoon — static game data */
(function (G) {
  'use strict';

  // ---------------------------------------------------------------- nations
  // weight = share of draws (tuned to look semi-realistic, not to be exact)
  const NATIONS = [
    { c: 'CA', n: 'Canada', w: 420 }, { c: 'US', n: 'United States', w: 290 }, { c: 'SE', n: 'Sweden', w: 80 },
    { c: 'RU', n: 'Russia', w: 50 }, { c: 'FI', n: 'Finland', w: 50 }, { c: 'CZ', n: 'Czechia', w: 40 },
    { c: 'CH', n: 'Switzerland', w: 18 }, { c: 'SK', n: 'Slovakia', w: 15 }, { c: 'DE', n: 'Germany', w: 12 },
    { c: 'DK', n: 'Denmark', w: 8 }, { c: 'LV', n: 'Latvia', w: 5 }, { c: 'AT', n: 'Austria', w: 4 },
    { c: 'NO', n: 'Norway', w: 3 }, { c: 'SI', n: 'Slovenia', w: 2 }, { c: 'FR', n: 'France', w: 2 },
    { c: 'BY', n: 'Belarus', w: 2 }, { c: 'UA', n: 'Ukraine', w: 2 }, { c: 'KZ', n: 'Kazakhstan', w: 2 },
    { c: 'LT', n: 'Lithuania', w: 1 }, { c: 'PL', n: 'Poland', w: 1 }, { c: 'IT', n: 'Italy', w: 1 },
    { c: 'JP', n: 'Japan', w: 1 }, { c: 'AU', n: 'Australia', w: 1 }, { c: 'GB', n: 'United Kingdom', w: 1 },
    { c: 'NL', n: 'Netherlands', w: 1 }, { c: 'KR', n: 'South Korea', w: 1 }, { c: 'HR', n: 'Croatia', w: 1 },
    { c: 'EE', n: 'Estonia', w: 1 }, { c: 'HU', n: 'Hungary', w: 1 }, { c: 'RO', n: 'Romania', w: 1 },
    { c: 'RS', n: 'Serbia', w: 1 }, { c: 'IS', n: 'Iceland', w: 1 }, { c: 'ES', n: 'Spain', w: 1 },
    { c: 'BE', n: 'Belgium', w: 1 }, { c: 'IE', n: 'Ireland', w: 1 }, { c: 'CN', n: 'China', w: 1 },
    { c: 'NZ', n: 'New Zealand', w: 1 }, { c: 'BR', n: 'Brazil', w: 1 }, { c: 'MX', n: 'Mexico', w: 1 },
    { c: 'ZA', n: 'South Africa', w: 1 }, { c: 'IL', n: 'Israel', w: 1 },
    // Mythical-only homes (never rolled for regular players)
    { c: 'VA', n: 'Vatican City', w: 0 }, { c: 'AN', n: 'Andromeda', w: 0 }, { c: 'NP', n: 'Nepal', w: 0 },
    { c: 'XN', n: 'North Pole', w: 0 }, { c: 'JM', n: 'Jamaica', w: 0 }, { c: 'MN', n: 'Mongolia', w: 0 }, { c: 'EG', n: 'Egypt', w: 0 }
  ];

  // Name pools: common, believable names for each country (no famous NHL surnames)
  const NAMES = {
    CA: {
      f: ['Connor', 'Tyler', 'Brayden', 'Dylan', 'Nathan', 'Logan', 'Cole', 'Riley', 'Brett', 'Carter', 'Hayden', 'Keegan', 'Owen', 'Jordan', 'Mathieu',
        'Jacob', 'Evan', 'Nolan', 'Ethan', 'Luke', 'Gabriel', 'Samuel', 'Alexis', 'Tristan', 'Liam', 'Noah', 'Wyatt', 'Jake', 'Kyle', 'Brandon', 'Justin', 'Mitchell'],
      l: ['Thibault', 'MacLeod', 'Fournier', 'Cardinal', 'Beaupre', 'Hollis', 'Rousseau', 'Driscoll', 'Quigley', 'Tremblay', 'Oakes', 'Pelletier', 'Grant', 'Gagnon',
        'Lavoie', 'Morrison', 'Fraser', 'Gauthier', 'Campbell', 'Desjardins', 'Lindsay', 'Paquette', 'Whitfield', 'MacKinnon', 'Bergeron', 'Ouellette', 'Arsenault',
        'Thompson', 'Mercer', 'Lafleur', 'Boudreau', 'McAllister', 'Chisholm', 'Dumont', 'Gillis', 'Robertson', 'Cormier', 'Leblanc', 'Henderson', 'Doucet']
    },
    US: {
      f: ['Jack', 'Brock', 'Zach', 'Trevor', 'Austin', 'Colton', 'Garrett', 'Weston', 'Blake', 'Quinn', 'Tanner', 'Beau', 'Chase', 'Ryder', 'Mason', 'Hunter',
        'Cody', 'Brady', 'Kyle', 'Sean', 'Drew', 'Matt', 'Grady', 'Jesse', 'Tucker', 'Cade', 'Reid', 'Shane', 'Caleb', 'Bryce', 'Nate', 'Tommy'],
      l: ['Weaver', 'Caldwell', 'Morrow', 'Shelby', 'Hutchins', 'Brandt', 'Vance', 'Hollister', 'Donnelly', 'Pike', 'Granger', 'Cobb', 'Sullivan', 'Fitzgerald',
        'Mahoney', 'Hartley', 'Carlson', 'Prescott', 'Whitman', 'Delaney', 'McCabe', 'Brennan', 'Keller', 'Dunn', 'Hayes', 'Bennett', 'Walsh', 'Gallagher',
        'Peterson', 'Callahan', 'Russell', 'Harmon', 'Bishop', 'Douglas', 'Foster', 'Rowe', 'Sawyer', 'Mitchell', 'Coleman', 'Barrett']
    },
    SE: {
      f: ['Elias', 'Viktor', 'Rasmus', 'Oskar', 'Hampus', 'Filip', 'Gustav', 'Albin', 'Lucas', 'Melker', 'Isak', 'Axel', 'Linus', 'Jesper', 'Anton', 'Emil', 'Olle', 'Ludvig', 'Johan', 'Erik'],
      l: ['Lindqvist', 'Sallstrom', 'Bergkvist', 'Nyholm', 'Ekstrom', 'Soderberg', 'Wallin', 'Ahlgren', 'Holmberg', 'Sundqvist', 'Lundin', 'Engstrom', 'Nordin',
        'Bjorklund', 'Hedlund', 'Akesson', 'Lindgren', 'Johansson', 'Karlsson', 'Nilsson', 'Eriksson', 'Svensson', 'Strand', 'Wikstrom', 'Hagberg']
    },
    RU: {
      f: ['Nikita', 'Artemi', 'Vadim', 'Kirill', 'Yegor', 'Maxim', 'Ilya', 'Danil', 'Timur', 'Roman', 'Pavel', 'Dmitri', 'Arseni', 'Semyon', 'Fyodor', 'Sergei', 'Alexei', 'Mikhail'],
      l: ['Vasilenko', 'Zhuravlev', 'Antipov', 'Shestakov', 'Ryabov', 'Kuzmin', 'Baranov', 'Lebedev', 'Morozov', 'Sokolov', 'Belov', 'Kozlov', 'Volkov',
        'Smirnov', 'Fedorov', 'Petrov', 'Popov', 'Orlov', 'Zaitsev', 'Novikov', 'Pavlov', 'Frolov', 'Gusev', 'Titov']
    },
    FI: {
      f: ['Eetu', 'Joonas', 'Aleksi', 'Miro', 'Kaapo', 'Niilo', 'Rasmus', 'Topi', 'Veeti', 'Arttu', 'Juho', 'Lauri', 'Ville', 'Otto', 'Sami', 'Teemu', 'Antti', 'Jesse'],
      l: ['Huhtala', 'Lehtinen', 'Koskela', 'Nieminen', 'Mustonen', 'Salminen', 'Hakkarainen', 'Heikkinen', 'Korpela', 'Peltonen', 'Saarinen', 'Makinen',
        'Hamalainen', 'Laaksonen', 'Lindholm', 'Kettunen', 'Rautiainen', 'Turunen', 'Hiltunen', 'Vaananen', 'Ojala', 'Lahtinen']
    },
    CZ: {
      f: ['Lukas', 'Ondrej', 'Matej', 'Tomas', 'Jakub', 'Dominik', 'Vojtech', 'Radek', 'Filip', 'Pavel', 'Adam', 'Jiri', 'Michal', 'Petr', 'Vaclav'],
      l: ['Horak', 'Dvorak', 'Novotny', 'Prochazka', 'Benes', 'Kratochvil', 'Sykora', 'Vesely', 'Cerny', 'Kolar', 'Pospisil', 'Svoboda', 'Kucera', 'Nemec',
        'Pokorny', 'Ruzicka', 'Fiser', 'Holub', 'Blaha', 'Zeman']
    },
    SK: {
      f: ['Juraj', 'Martin', 'Samuel', 'Marek', 'Tobias', 'Simon', 'Adam', 'Patrik', 'Michal', 'Lukas', 'Tomas', 'Peter'],
      l: ['Hudak', 'Kovacik', 'Bardos', 'Zilka', 'Strnad', 'Gernat', 'Horvath', 'Varga', 'Balaz', 'Molnar', 'Kollar', 'Benko', 'Simko', 'Lukac', 'Polak']
    },
    CH: {
      f: ['Nino', 'Timo', 'Sven', 'Loic', 'Janis', 'Reto', 'Noah', 'Gaetan', 'Luca', 'Yannick', 'Fabian', 'Damien', 'Marco', 'Joel'],
      l: ['Baumgartner', 'Hofer', 'Brunner', 'Marti', 'Suter', 'Meier', 'Keller', 'Gerber', 'Steiner', 'Frei', 'Moser', 'Wyss', 'Favre', 'Rochat', 'Gisler', 'Imhof']
    },
    DE: {
      f: ['Leon', 'Moritz', 'Tim', 'Lukas', 'Jonas', 'Felix', 'Nico', 'Maximilian', 'Paul', 'Jan', 'Tobias', 'Dominik', 'Kai', 'Marcel'],
      l: ['Hartmann', 'Wagner', 'Reichel', 'Becker', 'Schulz', 'Hoffmann', 'Krause', 'Bauer', 'Wolf', 'Neumann', 'Schwarz', 'Zimmermann', 'Braun', 'Kruger', 'Lehmann', 'Vogel']
    },
    DK: {
      f: ['Mads', 'Nikolaj', 'Frederik', 'Oliver', 'Jonas', 'Mikkel', 'Rasmus', 'Kasper', 'Magnus', 'Emil'],
      l: ['Jensen', 'Lauridsen', 'Nielsen', 'Hansen', 'Pedersen', 'Andersen', 'Christensen', 'Rasmussen', 'Madsen', 'Kjaer', 'Holm', 'Bech']
    },
    LV: {
      f: ['Rudolfs', 'Teodors', 'Elvis', 'Kaspars', 'Martins', 'Janis', 'Roberts', 'Ralfs', 'Edgars', 'Toms', 'Arturs'],
      l: ['Ozolins', 'Kalnins', 'Berzins', 'Liepins', 'Krumins', 'Zarins', 'Balodis', 'Vitols', 'Eglitis', 'Abolins', 'Sprogis', 'Jansons']
    },
    AT: {
      f: ['Marco', 'Thomas', 'Benjamin', 'Lukas', 'Florian', 'Manuel', 'Stefan', 'David', 'Raphael', 'Fabio'],
      l: ['Gruber', 'Huber', 'Bauer', 'Wagner', 'Pichler', 'Steiner', 'Moser', 'Mayer', 'Hofer', 'Leitner', 'Berger', 'Fuchs', 'Eder', 'Schwarz']
    },
    NO: {
      f: ['Mats', 'Andreas', 'Jonas', 'Ole', 'Sondre', 'Henrik', 'Markus', 'Tobias', 'Eirik', 'Sander'],
      l: ['Olsen', 'Haugen', 'Bakke', 'Johansen', 'Larsen', 'Berg', 'Hagen', 'Dahl', 'Lie', 'Moen', 'Solberg', 'Strand', 'Aas']
    },
    SI: { f: ['Anze', 'Jan', 'Rok', 'Ziga', 'Luka', 'Matic', 'Nejc', 'Blaz'], l: ['Novak', 'Horvat', 'Kranjc', 'Zupan', 'Potocnik', 'Kovacic', 'Mlakar', 'Vidmar', 'Golob', 'Kos'] },
    FR: {
      f: ['Pierre', 'Antoine', 'Hugo', 'Louis', 'Yohann', 'Thomas', 'Maxime', 'Julien', 'Nicolas', 'Florian', 'Kevin'],
      l: ['Roussel', 'Texier', 'Thinel', 'Martin', 'Bernard', 'Dubois', 'Moreau', 'Lefebvre', 'Girard', 'Lambert', 'Fontaine', 'Chevalier', 'Mercier', 'Garnier']
    },
    BY: { f: ['Mikhail', 'Andrei', 'Yegor', 'Artyom', 'Dmitri', 'Pavel', 'Vladislav', 'Ilya'], l: ['Ivanov', 'Kovalev', 'Novik', 'Lisovski', 'Bondar', 'Savchenko', 'Krivko', 'Zhuk', 'Pashkevich', 'Malashenko'] },
    UA: { f: ['Oleksandr', 'Andriy', 'Bohdan', 'Taras', 'Dmytro', 'Mykola', 'Yaroslav', 'Ivan'], l: ['Shevchenko', 'Bondarenko', 'Kovalenko', 'Tkachenko', 'Kravchenko', 'Melnyk', 'Boyko', 'Oliynyk', 'Lysenko', 'Marchenko'] },
    KZ: { f: ['Talgat', 'Damir', 'Yerlan', 'Nikita', 'Arman', 'Daniyar', 'Ruslan', 'Alikhan'], l: ['Akhmetov', 'Rymbek', 'Nurlanov', 'Seitkali', 'Zhakupov', 'Abenov', 'Kaliyev', 'Tulegenov', 'Bekov', 'Omarov'] },
    LT: { f: ['Lukas', 'Mantas', 'Tomas', 'Darius', 'Paulius', 'Jonas'], l: ['Kazlauskas', 'Petrauskas', 'Jankauskas', 'Stankevicius', 'Vasiliauskas', 'Zukauskas', 'Butkus', 'Paulauskas'] },
    PL: { f: ['Krystian', 'Pawel', 'Kamil', 'Marcin', 'Bartosz', 'Mateusz', 'Jakub', 'Piotr'], l: ['Kowalski', 'Nowak', 'Wisniewski', 'Wojcik', 'Kaminski', 'Lewandowski', 'Zielinski', 'Mazur', 'Krawczyk', 'Dabrowski'] },
    IT: { f: ['Marco', 'Luca', 'Matteo', 'Davide', 'Alessandro', 'Simone', 'Andrea', 'Federico'], l: ['Ricci', 'Fontana', 'Colombo', 'Rossi', 'Bianchi', 'Romano', 'Gallo', 'Conti', 'Marino', 'Greco'] },
    JP: { f: ['Kenta', 'Haruto', 'Daichi', 'Yuto', 'Ren', 'Sota', 'Takumi', 'Riku'], l: ['Hirano', 'Takagi', 'Nakajima', 'Sato', 'Suzuki', 'Tanaka', 'Watanabe', 'Ito', 'Kobayashi', 'Yamada'] },
    AU: { f: ['Lachlan', 'Jack', 'Mitchell', 'Brodie', 'Callum', 'Riley', 'Jayden', 'Hamish'], l: ['Smith', 'Jones', 'Wilson', 'Taylor', 'Kelly', 'Murray', 'Ryan', 'Harrison', 'Walker', 'Clarke'] },
    GB: { f: ['Liam', 'Ben', 'Callum', 'Robert', 'Oliver', 'Harry', 'James', 'Jamie', 'Lewis', 'Ross'], l: ['Davies', 'Farmer', 'Dowd', 'Evans', 'Hughes', 'Wright', 'Turner', 'Phillips', 'Shaw', 'Fletcher', 'Ward', 'Baker'] },
    NL: { f: ['Daan', 'Sem', 'Lars', 'Thijs', 'Bram', 'Ruben', 'Jesse', 'Stijn'], l: ['de Jong', 'Jansen', 'de Vries', 'van Dijk', 'Bakker', 'Visser', 'Smit', 'Mulder', 'Bos', 'Vos'] },
    KR: { f: ['Min-jun', 'Ji-ho', 'Seo-jun', 'Hyun-woo', 'Dong-hyun', 'Sung-min'], l: ['Kim', 'Lee', 'Park', 'Choi', 'Jung', 'Kang', 'Cho', 'Yoon'] },
    HR: { f: ['Luka', 'Ivan', 'Marko', 'Josip', 'Ante', 'Matej'], l: ['Horvat', 'Kovacevic', 'Babic', 'Maric', 'Juric', 'Novak', 'Knezevic', 'Vukovic'] },
    EE: { f: ['Rasmus', 'Markus', 'Robin', 'Martin', 'Karl', 'Sander'], l: ['Tamm', 'Saar', 'Sepp', 'Magi', 'Kask', 'Kukk', 'Rebane', 'Ilves'] },
    HU: { f: ['Bence', 'Mate', 'Levente', 'Daniel', 'Adam', 'Balazs'], l: ['Nagy', 'Kovacs', 'Toth', 'Szabo', 'Horvath', 'Varga', 'Kiss', 'Molnar'] },
    RO: { f: ['Andrei', 'Mihai', 'Alexandru', 'Stefan', 'Vlad', 'Cristian'], l: ['Popescu', 'Ionescu', 'Popa', 'Dumitru', 'Stan', 'Stoica', 'Gheorghe', 'Matei'] },
    RS: { f: ['Nikola', 'Stefan', 'Lazar', 'Milos', 'Marko', 'Luka'], l: ['Jovanovic', 'Petrovic', 'Nikolic', 'Markovic', 'Djordjevic', 'Stojanovic', 'Ilic', 'Pavlovic'] },
    IS: { f: ['Gunnar', 'Einar', 'Bjarki', 'Arnar', 'Sindri', 'Kristjan'], l: ['Jonsson', 'Sigurdsson', 'Gudmundsson', 'Magnusson', 'Olafsson', 'Einarsson', 'Kristjansson', 'Stefansson'] },
    ES: { f: ['Pablo', 'Alejandro', 'Javier', 'Daniel', 'Sergio', 'Adrian'], l: ['Garcia', 'Fernandez', 'Lopez', 'Martinez', 'Sanchez', 'Perez', 'Gomez', 'Ruiz'] },
    BE: { f: ['Arthur', 'Louis', 'Jules', 'Wout', 'Lucas', 'Thibaut'], l: ['Peeters', 'Janssens', 'Maes', 'Jacobs', 'Mertens', 'Willems', 'Claes', 'Dubois'] },
    IE: { f: ['Sean', 'Conor', 'Cian', 'Darragh', 'Patrick', 'Eoin'], l: ['Murphy', 'Kelly', 'Byrne', 'Ryan', 'Walsh', 'Doyle', 'McCarthy', 'Gallagher'] },
    CN: { f: ['Wei', 'Hao', 'Jun', 'Lei', 'Yang', 'Tao'], l: ['Wang', 'Li', 'Zhang', 'Liu', 'Chen', 'Yang', 'Zhao', 'Huang'] },
    NZ: { f: ['Liam', 'Jack', 'Oliver', 'Hamish', 'Nikau', 'Ethan'], l: ['Smith', 'Wilson', 'Thompson', 'Walker', 'Anderson', 'Mitchell', 'Ngata', 'Parata'] },
    BR: { f: ['Lucas', 'Gabriel', 'Mateus', 'Rafael', 'Thiago', 'Bruno'], l: ['Silva', 'Santos', 'Oliveira', 'Souza', 'Pereira', 'Costa', 'Rodrigues', 'Almeida'] },
    MX: { f: ['Diego', 'Santiago', 'Mateo', 'Emiliano', 'Rodrigo', 'Andres'], l: ['Hernandez', 'Garcia', 'Martinez', 'Lopez', 'Gonzalez', 'Ramirez', 'Flores', 'Torres'] },
    ZA: { f: ['Ruan', 'Pieter', 'Liam', 'Johan', 'Ethan', 'Sipho'], l: ['van der Merwe', 'Botha', 'Nel', 'du Plessis', 'Pretorius', 'Smit', 'Naidoo', 'Dlamini'] },
    IL: { f: ['Noam', 'Itai', 'Yonatan', 'Omer', 'Eitan', 'Ariel'], l: ['Cohen', 'Levi', 'Mizrahi', 'Peretz', 'Biton', 'Friedman', 'Katz', 'Shapiro'] },
    _: {
      f: ['Alex', 'Daniel', 'Erik', 'Adrian', 'Sebastian', 'Martin', 'Thomas', 'David'],
      l: ['Larsen', 'Novak', 'Jansen', 'Mertens', 'Horvat', 'Falk', 'Borg', 'Nagy']
    }
  };

  // women's first names for each country (surnames come from the same pools above, in their feminine form where the
  // language has one)
  const FEM_FIRST = {
    CA: ['Emma', 'Sarah', 'Brianne', 'Marie-Philip', 'Natalie', 'Rebecca', 'Jocelyne', 'Melodie', 'Laura', 'Emily', 'Sophie', 'Ashley', 'Kendall', 'Brooke', 'Jamie', 'Chloe',
      'Meghan', 'Renata', 'Ella', 'Avery', 'Jessica', 'Kristen', 'Genevieve', 'Ann-Renee', 'Claire', 'Hannah', 'Taylor', 'Madison', 'Jillian', 'Danielle', 'Olivia', 'Megan'],
    US: ['Hilary', 'Kendall', 'Amanda', 'Megan', 'Abbey', 'Caroline', 'Hannah', 'Brianna', 'Grace', 'Taylor', 'Kelly', 'Lacey', 'Savannah', 'Alex', 'Jesse', 'Maddie',
      'Riley', 'Cayla', 'Sydney', 'Lee', 'Rachel', 'Natalie', 'Allie', 'Kacey', 'Haley', 'Jocelyn', 'Monique', 'Gigi', 'Abby', 'Jenna', 'Erin', 'Paige'],
    SE: ['Emma', 'Hanna', 'Sara', 'Maja', 'Lina', 'Elin', 'Fanny', 'Matilda', 'Ebba', 'Linnea', 'Johanna', 'Sofie', 'Klara', 'Agnes', 'Ida', 'Frida', 'Wilma', 'Alva', 'Tove', 'Moa'],
    RU: ['Anna', 'Olga', 'Yekaterina', 'Svetlana', 'Polina', 'Darya', 'Valeria', 'Maria', 'Anastasia', 'Yelena', 'Tatiana', 'Alexandra', 'Viktoria', 'Ksenia', 'Nadezhda', 'Sofia', 'Irina', 'Alina'],
    FI: ['Noora', 'Jenni', 'Petra', 'Michelle', 'Elisa', 'Sanni', 'Emma', 'Venla', 'Ronja', 'Minnamari', 'Anni', 'Tanja', 'Nelli', 'Sini', 'Aino', 'Eveliina', 'Viivi', 'Susanna'],
    CZ: ['Klara', 'Katerina', 'Tereza', 'Aneta', 'Denisa', 'Kristyna', 'Barbora', 'Natalie', 'Adela', 'Michaela', 'Lucie', 'Veronika', 'Eliska', 'Petra', 'Simona'],
    SK: ['Nela', 'Petra', 'Lucia', 'Zuzana', 'Michaela', 'Veronika', 'Katarina', 'Simona', 'Barbora', 'Martina', 'Lenka', 'Romana'],
    CH: ['Alina', 'Lara', 'Sinja', 'Evelina', 'Phoebe', 'Florence', 'Nicole', 'Lisa', 'Noemi', 'Rahel', 'Laura', 'Andrea', 'Sarah', 'Anja'],
    DE: ['Laura', 'Julia', 'Franziska', 'Marie', 'Lena', 'Anna', 'Sophie', 'Kerstin', 'Jule', 'Tanja', 'Nina', 'Carina', 'Lea', 'Sandra'],
    DK: ['Josefine', 'Emma', 'Ida', 'Freja', 'Mathilde', 'Sofie', 'Cecilie', 'Laura', 'Anne', 'Nanna'],
    LV: ['Ieva', 'Laura', 'Kristine', 'Elina', 'Anete', 'Liga', 'Agnese', 'Madara', 'Zane', 'Sintija', 'Linda'],
    AT: ['Theresa', 'Anna', 'Lisa', 'Katharina', 'Julia', 'Sophie', 'Magdalena', 'Viktoria', 'Christina', 'Leonie'],
    NO: ['Ingrid', 'Thea', 'Nora', 'Emilie', 'Mari', 'Ida', 'Silje', 'Tuva', 'Andrea', 'Hedda'],
    SI: ['Pia', 'Nika', 'Ana', 'Lara', 'Eva', 'Maja', 'Tjasa', 'Spela'],
    FR: ['Lara', 'Chloe', 'Marion', 'Clara', 'Lea', 'Manon', 'Camille', 'Julie', 'Pauline', 'Emilie', 'Margaux'],
    BY: ['Darya', 'Anastasia', 'Yelena', 'Olga', 'Alina', 'Viktoria', 'Natalia', 'Yulia'],
    UA: ['Oksana', 'Iryna', 'Kateryna', 'Olena', 'Yulia', 'Natalia', 'Sofiya', 'Anastasiya'],
    KZ: ['Aigerim', 'Dana', 'Aruzhan', 'Madina', 'Kamila', 'Alina', 'Saule', 'Zhanna'],
    LT: ['Egle', 'Ieva', 'Gabija', 'Austeja', 'Ruta', 'Greta'],
    PL: ['Anna', 'Katarzyna', 'Agnieszka', 'Natalia', 'Julia', 'Zuzanna', 'Wiktoria', 'Magdalena'],
    IT: ['Giulia', 'Martina', 'Chiara', 'Sara', 'Francesca', 'Alessia', 'Elisa', 'Valentina'],
    JP: ['Akane', 'Haruka', 'Yuka', 'Nana', 'Rui', 'Sena', 'Ami', 'Miku'],
    AU: ['Charlotte', 'Olivia', 'Mia', 'Sophie', 'Georgia', 'Ruby', 'Jess', 'Chloe'],
    GB: ['Amy', 'Sophie', 'Lucy', 'Katie', 'Ellie', 'Hannah', 'Grace', 'Emily', 'Megan', 'Freya'],
    NL: ['Emma', 'Sanne', 'Lotte', 'Fleur', 'Anouk', 'Iris', 'Femke', 'Noor'],
    KR: ['Ji-woo', 'Seo-yeon', 'Min-seo', 'Ha-eun', 'Su-ah', 'Ye-jin'],
    HR: ['Ana', 'Petra', 'Lucija', 'Iva', 'Marija', 'Lana'],
    EE: ['Liis', 'Kertu', 'Maria', 'Grete', 'Laura', 'Anna'],
    HU: ['Fanni', 'Reka', 'Anna', 'Petra', 'Dora', 'Zsofia'],
    RO: ['Ioana', 'Andreea', 'Maria', 'Elena', 'Bianca', 'Alexandra'],
    RS: ['Milica', 'Jelena', 'Ana', 'Marija', 'Teodora', 'Jovana'],
    IS: ['Sunna', 'Kristin', 'Gudrun', 'Silja', 'Helga', 'Ragna'],
    ES: ['Lucia', 'Paula', 'Maria', 'Carmen', 'Elena', 'Alba'],
    BE: ['Lotte', 'Elise', 'Marie', 'Lien', 'Julie', 'Fien'],
    IE: ['Aoife', 'Ciara', 'Niamh', 'Siobhan', 'Roisin', 'Orla'],
    CN: ['Fang', 'Jing', 'Min', 'Xin', 'Yan', 'Lan'],
    NZ: ['Olivia', 'Charlotte', 'Aroha', 'Mia', 'Ruby', 'Isla'],
    BR: ['Ana', 'Beatriz', 'Julia', 'Larissa', 'Mariana', 'Camila'],
    MX: ['Valentina', 'Sofia', 'Ximena', 'Fernanda', 'Daniela', 'Regina'],
    ZA: ['Anika', 'Lerato', 'Chloe', 'Thandi', 'Carla', 'Zanele'],
    IL: ['Noa', 'Maya', 'Shira', 'Tamar', 'Yael', 'Michal'],
    _: ['Anna', 'Maria', 'Elena', 'Sara', 'Laura', 'Nina', 'Eva', 'Mia']
  };

  // lower-division cities follow the player's favourite country when there is a list for it
  const CITY_BY_NAT = {
    CA: ['Kelowna', 'Brandon', 'Moncton', 'Thunder Bay', 'Saskatoon', 'Red Deer', 'Nanaimo', 'Sudbury', 'Kamloops', 'Rimouski', 'Prince Albert', 'Medicine Hat', 'Sarnia', 'Halifax', 'Lethbridge', 'Kingston'],
    US: ['Duluth', 'Spokane', 'Fargo', 'Bangor', 'Toledo', 'Wichita', 'Boise', 'Albany', 'Peoria', 'Tulsa', 'Erie', 'Muskegon', 'Sioux Falls', 'Green Bay', 'Lincoln', 'Madison'],
    SE: ['Malmo', 'Lulea', 'Frolunda', 'Skelleftea', 'Leksand', 'Linkoping', 'Vaxjo', 'Orebro', 'Timra', 'Brynas', 'Modo', 'Mora', 'Rogle', 'Karlskrona', 'Djurgarden', 'Farjestad'],
    FI: ['Lahti', 'Tampere', 'Turku', 'Oulu', 'Kuopio', 'Pori', 'Rauma', 'Jyvaskyla', 'Hameenlinna', 'Lappeenranta', 'Mikkeli', 'Joensuu', 'Vaasa', 'Seinajoki', 'Espoo', 'Kouvola'],
    RU: ['Kazan', 'Omsk', 'Ufa', 'Yaroslavl', 'Chelyabinsk', 'Magnitogorsk', 'Novosibirsk', 'Sochi', 'Khabarovsk', 'Nizhny', 'Cherepovets', 'Tolyatti', 'Podolsk', 'Kursk', 'Perm', 'Tver'],
    CZ: ['Zlin', 'Brno', 'Pilsen', 'Liberec', 'Pardubice', 'Kladno', 'Olomouc', 'Trinec', 'Vitkovice', 'Karlovy Vary', 'Litvinov', 'Jihlava', 'Hradec', 'Mlada', 'Budejovice', 'Kometa'],
    CH: ['Davos', 'Lugano', 'Bern', 'Zug', 'Fribourg', 'Geneva', 'Biel', 'Langnau', 'Ambri', 'Lausanne', 'Rapperswil', 'Kloten', 'Olten', 'Visp', 'Ajoie', 'Chur'],
    SK: ['Kosice', 'Nitra', 'Zvolen', 'Trencin', 'Poprad', 'Banska', 'Michalovce', 'Liptov', 'Zilina', 'Presov', 'Detva', 'Martin', 'Spisska', 'Ruzinov', 'Topolcany', 'Skalica'],
    DE: ['Mannheim', 'Cologne', 'Munich', 'Berlin', 'Ingolstadt', 'Krefeld', 'Augsburg', 'Iserlohn', 'Wolfsburg', 'Nuremberg', 'Straubing', 'Schwenningen', 'Bremerhaven', 'Dusseldorf', 'Kassel', 'Frankfurt'],
    DK: ['Odense', 'Aalborg', 'Herning', 'Esbjerg', 'Rodovre', 'Frederikshavn', 'Herlev', 'Rungsted', 'Sonderjylland', 'Aarhus', 'Gentofte', 'Hvidovre', 'Vojens', 'Silkeborg', 'Horsens', 'Vejle'],
    LV: ['Riga', 'Liepaja', 'Daugavpils', 'Jelgava', 'Ogre', 'Valmiera', 'Ventspils', 'Kurbads', 'Zemgale', 'Mogo', 'Prizma', 'Tukums', 'Sigulda', 'Cesis', 'Jurmala', 'Rezekne'],
    AT: ['Graz', 'Vienna', 'Salzburg', 'Klagenfurt', 'Villach', 'Linz', 'Innsbruck', 'Dornbirn', 'Feldkirch', 'Bregenz', 'Kitzbuhel', 'Zell', 'Steyr', 'Wels', 'Lustenau', 'Kapfenberg'],
    NO: ['Oslo', 'Stavanger', 'Lillehammer', 'Storhamar', 'Frisk', 'Sparta', 'Valerenga', 'Lorenskog', 'Narvik', 'Stjernen', 'Manglerud', 'Comet', 'Gruener', 'Tromso', 'Bergen', 'Trondheim'],
    FR: ['Grenoble', 'Rouen', 'Angers', 'Gap', 'Briancon', 'Chamonix', 'Amiens', 'Bordeaux', 'Cergy', 'Mulhouse', 'Nice', 'Anglet', 'Strasbourg', 'Dijon', 'Lyon', 'Epinal'],
    IT: ['Bolzano', 'Asiago', 'Val Pusteria', 'Merano', 'Renon', 'Fassa', 'Gardena', 'Cortina', 'Milano', 'Torino', 'Varese', 'Feltre', 'Pinerolo', 'Como', 'Alleghe', 'Vipiteno'],
    PL: ['Krakow', 'Katowice', 'Tychy', 'Sanok', 'Bytom', 'Torun', 'Gdansk', 'Jastrzebie', 'Oswiecim', 'Opole', 'Podhale', 'Unia', 'Zaglebie', 'Polonia', 'Lodz', 'Poznan'],
    JP: ['Sapporo', 'Tomakomai', 'Kushiro', 'Nikko', 'Hachinohe', 'Yokohama', 'Tokyo', 'Obihiro', 'Nagano', 'Sendai', 'Aomori', 'Osaka', 'Kobe', 'Nagoya', 'Fukuoka', 'Hiroshima'],
    GB: ['Belfast', 'Sheffield', 'Nottingham', 'Cardiff', 'Glasgow', 'Dundee', 'Fife', 'Guildford', 'Coventry', 'Manchester', 'Hull', 'Swindon', 'Basingstoke', 'Peterborough', 'Telford', 'Leeds'],
    UA: ['Kyiv', 'Kharkiv', 'Kremenchuk', 'Druzhkivka', 'Odesa', 'Lviv', 'Dnipro', 'Bila Tserkva', 'Sumy', 'Kherson', 'Zaporizhzhia', 'Poltava', 'Vinnytsia', 'Chernihiv', 'Rivne', 'Lutsk']
  };
  const CITIES = ['Kelowna', 'Brandon', 'Moncton', 'Thunder Bay', 'Saskatoon', 'Red Deer', 'Nanaimo', 'Sudbury',
    'Duluth', 'Spokane', 'Fargo', 'Bangor', 'Toledo', 'Wichita', 'Boise', 'Albany', 'Peoria', 'Tulsa',
    'Lahti', 'Malmo', 'Zlin', 'Davos', 'Graz', 'Odense'];
  // extra names so a 32-team Division 1 never repeats a city or a nickname
  const EXTRA_CITIES = ['Riga', 'Tampere', 'Malmo', 'Zurich', 'Pilsen', 'Kosice', 'Lugano', 'Turku', 'Rochester', 'Hershey', 'Providence', 'Milwaukee', 'Hamilton', 'Laval', 'Regina', 'Lethbridge'];
  const EXTRA_MASCOTS = ['Storm', 'Blades', 'Comets', 'Phantoms', 'Monarchs', 'Admirals', 'Rangers', 'Generals', 'Huskies', 'Lynx', 'Stallions', 'Bulldogs', 'Chiefs', 'Mustangs', 'Nordiques', 'Voyageurs'];
  const MASCOTS = ['Wolves', 'Ironmen', 'Otters', 'Thunder', 'Kings', 'Ravens', 'Bisons', 'Rockets', 'Mariners',
    'Pilots', 'Bruins', 'Cyclones', 'Steelheads', 'Foxes', 'Comets', 'Hawks', 'Knights', 'Lumberjacks',
    'Sabres', 'Grizzlies', 'Mustangs', 'Pioneers', 'Blizzard', 'Titans'];

  // ---------------------------------------------------------------- rarity
  // shards to promote climb steeply; goalies pay 1.5x (only two of them to build)
  const RARITY = [
    { k: 'common', n: 'Common', cap: 30, color: '#8b93a1', shards: 0 },
    { k: 'uncommon', n: 'Uncommon', cap: 45, color: '#3fa65c', shards: 60 },
    { k: 'rare', n: 'Rare', cap: 60, color: '#3b7dd8', shards: 200 },
    { k: 'epic', n: 'Epic', cap: 78, color: '#8a4fd1', shards: 500 },
    { k: 'legendary', n: 'Legendary', cap: 99, color: '#e07a1f', shards: 420 }
  ];
  const RIDX = {}; RARITY.forEach((r, i) => { RIDX[r.k] = i; });
  const GOLD = '#d4a620';
  const GOALIE_SHARD_MULT = 1.5;
  // the highest rarity a player can be promoted to, by division
  // highest rarity reachable by promotion. Legendary is never a promotion: draft, sign or win one.
  const PROMO_CAP = { 8: 2, 7: 2, 6: 3, 5: 3, 4: 3, 3: 3, 2: 3, 1: 3 };

  // ---------------------------------------------------------------- attrs
  const SKATER_ATTRS = ['skating', 'shooting', 'passing', 'hands', 'iq', 'grit', 'defense'];
  const GOALIE_ATTRS = ['gloveHigh', 'gloveLow', 'blockerHigh', 'blockerLow', 'fiveHole', 'quickness', 'positioning', 'rebound', 'iq', 'puckhandling'];
  const ATTR_LABEL = {
    skating: 'Skating', shooting: 'Shooting', passing: 'Passing', hands: 'Hands', iq: 'IQ', grit: 'Grit', defense: 'Defense',
    gloveHigh: 'High glove', gloveLow: 'Low glove', blockerHigh: 'High blocker', blockerLow: 'Low blocker',
    fiveHole: 'Five-hole', quickness: 'Quickness', positioning: 'Positioning', rebound: 'Rebound control', puckhandling: 'Puck handling'
  };

  // position-weighted overall
  const OVR_W = {
    C: { shooting: 0.20, passing: 0.24, hands: 0.20, skating: 0.14, iq: 0.18, grit: 0.02, defense: 0.02 },
    LW: { shooting: 0.26, passing: 0.16, hands: 0.22, skating: 0.18, iq: 0.10, grit: 0.05, defense: 0.03 },
    RW: { shooting: 0.26, passing: 0.16, hands: 0.22, skating: 0.18, iq: 0.10, grit: 0.05, defense: 0.03 },
    D: { defense: 0.34, skating: 0.22, iq: 0.18, grit: 0.12, passing: 0.10, hands: 0.02, shooting: 0.02 },
    G: { gloveHigh: 0.13, gloveLow: 0.11, blockerHigh: 0.11, blockerLow: 0.10, fiveHole: 0.11, quickness: 0.13, positioning: 0.12, rebound: 0.08, iq: 0.07, puckhandling: 0.04 }
  };

  // ---------------------------------------------------------------- player types
  // str: attributes that reach the full rarity cap; weak: capped lower. Legendary keeps the shape (strengths 99).
  // goal/ast/pim/hits/blk scale how the sim hands out those stats.
  const TYPES = {
    sniper: { n: 'Sniper', ab: 'SNP', g: 'F', str: ['shooting', 'hands'], weak: ['defense', 'grit'], goal: 1.4, ast: 0.85, pim: 0.5, hits: 0.6, blk: 0.6, d: 'Lives to shoot. Scores the most, defends the least.' },
    playmaker: { n: 'Playmaker', ab: 'PLY', g: 'F', str: ['passing', 'iq', 'hands'], weak: ['grit', 'defense'], goal: 0.8, ast: 1.45, pim: 0.5, hits: 0.6, blk: 0.7, d: 'Sets up linemates. Piles up assists.' },
    power: { n: 'Power Forward', ab: 'PWF', g: 'F', str: ['shooting', 'grit'], weak: ['hands', 'passing'], goal: 1.15, ast: 0.9, pim: 1.4, hits: 1.7, blk: 0.8, d: 'Goals and hits in one body. Takes penalties.' },
    twoway: { n: 'Two-Way Forward', ab: 'TWF', g: 'F', str: ['defense', 'iq', 'passing'], weak: ['shooting', 'hands', 'grit'], goal: 0.85, ast: 1.0, pim: 0.6, hits: 1.0, blk: 1.4, d: 'Plays both ends. Best plus-minus, high defense cap.' },
    enforcer: { n: 'Enforcer', ab: 'ENF', g: 'F', str: ['grit', 'defense'], weak: ['hands', 'passing', 'shooting'], goal: 0.55, ast: 0.6, pim: 3.2, hits: 2.8, blk: 1.1, d: 'Protects teammates. Hits, fights, and penalty minutes.' },
    ofd: { n: 'Offensive Defenseman', ab: 'OFD', g: 'D', str: ['passing', 'shooting', 'skating'], weak: ['defense', 'grit'], goal: 1.7, ast: 1.45, pim: 0.7, hits: 0.7, blk: 0.8, d: 'Joins the rush. Points from the blue line.' },
    dfd: { n: 'Defensive Defenseman', ab: 'DFD', g: 'D', str: ['defense', 'grit'], weak: ['shooting', 'hands'], goal: 0.5, ast: 0.7, pim: 1.3, hits: 1.5, blk: 1.6, d: 'Shuts the door. Blocks shots, clears the crease.' },
    twd: { n: 'Two-Way Defenseman', ab: 'TWD', g: 'D', str: ['defense', 'passing'], weak: [], goal: 1.0, ast: 1.05, pim: 0.9, hits: 1.0, blk: 1.1, d: 'Balanced at both ends.' },
    goalie: { n: 'Goaltender', ab: 'G', g: 'G', str: [], weak: [], goal: 0, ast: 0.05, pim: 0.1, hits: 0, blk: 0, d: 'Ten separate skills. Hard to max out; a great one carries a team.' },
    myth: { n: 'Mythical', ab: 'MYT', g: 'F', str: [], weak: [], goal: 1.0, ast: 1.0, pim: 0.8, hits: 1.0, blk: 1.0, d: 'No set role. Plays any position, including goal.' }
  };
  const TYPE_ODDS = { F: [['sniper', 22], ['playmaker', 22], ['power', 20], ['twoway', 22], ['enforcer', 14]], D: [['ofd', 33], ['dfd', 33], ['twd', 34]] };

  // ---------------------------------------------------------------- gear
  const GEAR_SLOTS = {
    skater: [
      { k: 'helmet', n: 'Helmet', p: 'iq', s: 'defense' },
      { k: 'gloves', n: 'Gloves', p: 'hands', s: 'grit' },
      { k: 'stick', n: 'Stick', p: 'shooting', s: 'passing' },
      { k: 'skates', n: 'Skates', p: 'skating', s: 'defense' }
    ],
    goalie: [
      { k: 'glove', n: 'Glove', p: 'gloveHigh', s: 'gloveLow' },
      { k: 'blocker', n: 'Blocker', p: 'blockerHigh', s: 'blockerLow' },
      { k: 'stick', n: 'Stick', p: 'puckhandling', s: 'rebound' },
      { k: 'pads', n: 'Pads', p: 'fiveHole', s: 'positioning' }
    ]
  };
  // a full Legendary set adds roughly +8 to +10 Overall to a maxed player
  const GEAR_BANDS = {
    common: { p: [1, 2], s: [0, 0] },
    uncommon: { p: [2, 4], s: [0, 1] },
    rare: { p: [4, 6], s: [1, 2] },
    epic: { p: [6, 9], s: [2, 4] },
    legendary: { p: [9, 13], s: [4, 6] }
  };

  // ---------------------------------------------------------------- x-factors (no slot below rare; a second at legendary)
  // Traits: superstar powers from Hall of Fame (franchise) achievements. Only Legendary players (1 slot) and
  // Hall of Famers (2 slots) can wear them. Strong, but each one tops out well short of winning games on its own.
  const XFACTORS = [
    { k: 'workhorse', n: 'Iron Lungs', r: 'rare', pos: 'skater', d: 'Never seems to get tired; coaches lean on that line late (no third-period fade, +12% ice time for the line)' },
    { k: 'heavyshot', n: 'Heavy Shot', r: 'rare', pos: 'skater', d: 'Goalies hate seeing that shot coming (+15% shots, +20% share of the line’s goals)' },
    { k: 'shutdown', n: 'Shutdown', r: 'rare', pos: 'skater', d: 'Takes the other team’s best player out of the game (opposing offense −6%)' },
    { k: 'bodyguard', n: 'Bodyguard', r: 'rare', pos: 'skater', d: 'Nobody takes liberties with a teammate (rivals take +25% penalties)' },
    { k: 'playmaker', n: 'Quarterback', r: 'epic', pos: 'skater', d: 'Runs the offense from the half-wall (primary assist when on the ice, +6% line offense)' },
    { k: 'gloveflash', n: 'Brick Wall', r: 'epic', pos: 'goalie', d: 'In the zone every night; nothing gets through (+.010 SV%)' },
    { k: 'bornleader', n: 'Born Leader', r: 'epic', pos: 'skater', d: 'The whole room follows; cliques and bad fits disappear (wipes all negative chemistry in the lineup)' },
    { k: 'franchise', n: 'Franchise Player', r: 'legendary', pos: 'skater', d: 'The face of the club; the coach plays that line like a first line (first-line ice time, +5% line offense)' },
    { k: 'generational', n: 'Generational', r: 'legendary', pos: 'skater', d: 'A once-in-a-generation talent who takes over against weaker teams (much bigger scoring share vs weaker opponents, +10% goals)' },
    { k: 'mrplayoffs', n: 'Mr. Playoffs', r: 'legendary', pos: 'skater', d: 'Rises to the big occasions and lifts everyone along (+6% team offense in the playoffs)' }
  ];

  // ---------------------------------------------------------------- tendencies
  // Three per player, on top of attributes: how he plays, not how good he is. good: shown green or red.
  // fx multiplies sim weights: shot (share of shots), goal (share of goals), ast (assist weight), back (his line's
  // defensive work), hits, pim (penalties); po_goal applies in the playoffs only. Goalies: sv and po_sv add to save %.
  // Pairs in the same `x` group never go together (a Natural Scorer is never Snakebitten).
  const TENDENCIES = {
    shooter: { n: 'Shoots first', good: true, x: 'sp', w: { sniper: 3, power: 2, ofd: 2, playmaker: 0.4, enforcer: 0.3, dfd: 0.3 }, d: 'Looks to shoot first (+35% shots, +4% goals)', fx: { shot: 1.35, goal: 1.04 } },
    passer: { n: 'Pass-first', good: true, x: 'sp2', w: { playmaker: 3, twd: 1.5, ofd: 1.5, sniper: 0.4, enforcer: 0.3 }, d: 'Always looking for an open teammate (+35% assists, −20% shots)', fx: { ast: 1.35, shot: 0.8 } },
    scorer: { n: 'Natural scorer', good: true, x: 'sc', w: { sniper: 3, power: 1.5, enforcer: 0.2, dfd: 0.2 }, d: 'Has a knack for finding the net (+18% goal share)', fx: { goal: 1.18 } },
    snakebit: { n: 'Snakebitten', good: false, x: 'sc', w: { enforcer: 2, dfd: 2, twoway: 1.5, sniper: 0.4 }, d: 'Squeezes the stick too tight around the net (−15% goal share)', fx: { goal: 0.85 } },
    backcheck: { n: 'Backchecker', good: true, x: 'bk', w: { twoway: 3, dfd: 2, twd: 2, sniper: 0.4, ofd: 0.5 }, d: 'Hustles back every shift (+15% defensive work for the unit)', fx: { back: 1.15 } },
    lazy: { n: 'Lazy backchecker', good: false, x: 'bk', w: { sniper: 1.5, ofd: 1.5, twoway: 0.2, dfd: 0.2 }, d: 'Coasts back when the puck turns over (−15% defensive work for the unit)', fx: { back: 0.85 } },
    hitter: { n: 'Big hitter', good: true, x: 'ht', w: { enforcer: 3, power: 3, dfd: 2, sniper: 0.3, playmaker: 0.3 }, d: 'Finishes every check (+60% hits)', fx: { hits: 1.6 } },
    soft: { n: 'Avoids contact', good: false, x: 'ht', w: { playmaker: 2, sniper: 2, ofd: 1.5, enforcer: 0.1, power: 0.2 }, d: 'Shies away from the boards (−50% hits)', fx: { hits: 0.5 } },
    disciplined: { n: 'Disciplined', good: true, x: 'pm', w: { twoway: 2, twd: 2, playmaker: 1.5, enforcer: 0.3 }, d: 'Keeps the stick down and the head cool (−45% penalties)', fx: { pim: 0.55 } },
    hothead: { n: 'Hothead', good: false, x: 'pm', w: { enforcer: 3, power: 2, sniper: 0.4, playmaker: 0.4 }, d: 'Can’t let anything go (+70% penalties)', fx: { pim: 1.7 } },
    netfront: { n: 'Net-front presence', good: true, x: 'nf', w: { power: 3, enforcer: 2, sniper: 0.5, ofd: 0.3, dfd: 0.3 }, d: 'Lives in the blue paint (+10% goals, +20% hits)', fx: { goal: 1.1, hits: 1.2 } },
    speedster: { n: 'Breakaway speed', good: true, x: 'sd', w: { sniper: 2, twoway: 1.5, ofd: 1.5, playmaker: 1.5, enforcer: 0.3, dfd: 0.5 }, d: 'Burns defenders wide (+15% shots, +6% goals)', fx: { shot: 1.15, goal: 1.06 } },
    blocker: { n: 'Shot blocker', good: true, x: 'bl', w: { dfd: 3, twd: 2, twoway: 2, sniper: 0.2, playmaker: 0.3 }, d: 'Throws the body in front of shots (+70% blocks)', fx: { blk: 1.7 } },
    selfish: { n: 'Puck hog', good: false, x: 'sp2', w: { sniper: 2, ofd: 1, playmaker: 0.2, twoway: 0.5 }, d: 'Holds onto the puck too long (−30% assists, +20% shots)', fx: { ast: 0.7, shot: 1.2 } },
    turnovers: { n: 'Turnover prone', good: false, x: 'to', w: { ofd: 1.5, enforcer: 1.5, playmaker: 1, twoway: 0.4, dfd: 0.5 }, d: 'Forces passes into traffic (−7% defensive work, −5% goals)', fx: { back: 0.93, goal: 0.95 } },
    leader: { n: 'Leader', good: true, x: 'ld', d: 'Keeps the bench together (+2% chemistry for the line or pair)', fx: { chem: 0.02 } },
    grinder: { n: 'Grinder', good: true, x: 'gr', w: { power: 2, enforcer: 2, twoway: 2, sniper: 0.3, playmaker: 0.5 }, d: 'Wins the battles along the wall (+30% hits, +8% defensive work)', fx: { hits: 1.3, back: 1.08 } },
    clutch: { n: 'Clutch', good: true, x: 'cl', d: 'Rises to big occasions (+25% goal share in the playoffs)', fx: { po_goal: 1.25 } },
    choker: { n: 'Disappears in the playoffs', good: false, x: 'cl', d: 'Grips the stick tighter when it matters (−20% goal share in the playoffs)', fx: { po_goal: 0.8 } },
    biggame: { n: 'Big-game goalie', good: true, x: 'gbg', d: 'Rises to big occasions (+.006 SV% in the playoffs)', g: true, fx: { po_sv: 0.006 } },
    shaky: { n: 'Shaky under pressure', good: false, x: 'gbg', d: 'Gets rattled when the stakes rise (−.006 SV% in the playoffs)', g: true, fx: { po_sv: -0.006 } },
    calm: { n: 'Calm in the crease', good: true, x: 'grb', d: 'Calm and square to every shot (+.003 SV%)', g: true, fx: { sv: 0.003 } },
    rebounds: { n: 'Gives up rebounds', good: false, x: 'grb', d: 'Leaves pucks lying in the crease (−.004 SV%)', g: true, fx: { sv: -0.004 } },
    workhorse: { n: 'Workhorse', good: true, x: 'gwh', d: 'Wants the net every night (as the starter, the backup plays only 1 night in 5)', g: true, fx: { wh: 1 } },
    glovehand: { n: 'Quick glove', good: true, x: 'ggl', d: 'Lightning-quick glove hand (+.002 SV%)', g: true, fx: { sv: 0.002 } }
  };

  // ---------------------------------------------------------------- mythicals
  // One-of-a-kind players, only from the Mythical draft pick in the Franchise store. They carry over to every new
  // franchise automatically. each has its own portrait (art.js) and three signature tendencies that never reroll
  const MYTHICALS = [
    { k: 'sasquatch', n: 'Sasquatch', pos: 'D', nat: 'US', from: 'The Pacific Northwest', ht: 98, wt: 500, tend: ['m_footprints', 'm_treeline', 'm_elusive'], d: 'Eight feet of Pacific Northwest legend. Nobody has ever filmed him clearly.' },
    { k: 'visitor', n: 'The Visitor', pos: 'C', nat: 'AN', from: 'Andromeda', ht: 73, wt: 150, tend: ['m_foresight', 'm_warp', 'm_abduct'], d: 'Arrived in a flash of light over the arena. Plays the game like he has seen it from above.' },
    { k: 'pope', n: 'The Pope', pos: 'G', nat: 'VA', from: 'Vatican City', ht: 70, wt: 170, tend: ['m_blessing', 'm_miracle', 'm_infallible'], d: 'Blesses both posts before every game. Saves you would swear were miracles.' },
    { k: 'groque', n: 'Groque', pos: 'RW', nat: 'CA', from: 'Montreal, Quebec', ht: 76, wt: 260, tend: ['m_algorithm', 'm_nocode', 'm_bonjour'], d: 'A French-Canadian hockey robot. Answers every question with a slapshot.' },
    { k: 'wizard', n: 'The Wizard', pos: 'G', nat: 'GB', from: 'An Old Tower in Wales', ht: 74, wt: 160, tend: ['m_spell', 'm_crystal', 'm_staff'], d: 'Six hundred years old and still the best goalie in the realm. The puck simply refuses to go in.' },
    { k: 'yeti', n: 'Yeti', pos: 'LW', nat: 'NP', from: 'The Himalayas', ht: 94, wt: 450, tend: ['m_avalanche', 'm_icevein', 'm_abominable'], d: 'Sasquatch’s cousin from the top of the world. Brings his own snowstorm.' },
    { k: 'chupacabra', n: 'Chupacabra', pos: 'RW', nat: 'MX', from: 'The Mexican Hills', ht: 66, wt: 140, tend: ['m_pest', 'm_nocturnal', 'm_quick'], d: 'Small, fast, and nasty. Nobody knows what it is, but everybody hates playing against it.' },
    { k: 'nessie', n: 'Nessie', pos: 'D', nat: 'GB', from: 'Loch Ness, Scotland', ht: 90, wt: 900, tend: ['m_loch', 'm_neck', 'm_sightings'], d: 'Spends most games under the surface, then pops up exactly where the puck is.' },
    { k: 'santa', n: 'Santa Claus', pos: 'C', nat: 'XN', from: 'The North Pole', ht: 69, wt: 290, tend: ['m_gifts', 'm_list', 'm_jolly'], d: 'Knows when you’ve been sleeping on defense. Never misses a delivery to the slot.' },
    { k: 'grandma', n: 'Grandma Rose', pos: 'LW', nat: 'CA', from: 'The House Down the Street', ht: 61, wt: 125, tend: ['m_cookies', 'm_knitting', 'm_hugs'], d: 'Eighty-two years old. Brings a tin of cookies to every game and puts up points like nobody else.' },
    { k: 'rastaman', n: 'Rastaman', pos: 'D', nat: 'JM', from: 'Kingston, Jamaica', ht: 74, wt: 190, tend: ['m_onelove', 'm_irie', 'm_bobsled'], d: 'Learned to skate on a bobsled track and never stopped smiling. The calmest man in any building.' },
    { k: 'raptor', n: 'Velociraptor', pos: 'LW', nat: 'MN', from: 'The Gobi Desert', ht: 30, wt: 33, tend: ['m_pack', 'm_claw', 'm_feathers'], d: 'Real velociraptors were about the size of a turkey. Nobody told him, and nobody wants to.' },
    { k: 'krampus', n: 'Krampus', pos: 'D', nat: 'AT', from: 'The Austrian Alps', ht: 84, wt: 310, tend: ['m_naughty', 'm_chains', 'm_birch'], d: 'Santa’s other half. Handles the naughty list personally, mostly along the boards.' },
    { k: 'leprechaun', n: 'Leprechaun', pos: 'RW', nat: 'IE', from: 'The End of the Rainbow', ht: 36, wt: 40, tend: ['m_luck', 'm_potgold', 'm_rainbow'], d: 'Two feet of pure luck. Every bounce goes his way, and he never lets you forget it.' },
    { k: 'mummy', n: 'The Mummy', pos: 'D', nat: 'EG', from: 'The Valley of the Kings', ht: 72, wt: 120, tend: ['m_wrapped', 'm_ancient', 'm_curse'], d: 'Three thousand years old and still blocking shots. Slow to get going, impossible to get past.' },
    { k: 'gnome', n: 'Garden Gnome', pos: 'RW', nat: 'DE', from: 'A Garden in Bavaria', ht: 28, wt: 30, tend: ['m_garden', 'm_lowcentre', 'm_redhat'], d: 'Stood perfectly still in a garden for forty years. Now he will not stop moving.' },
    { k: 'odin', n: 'Odin', pos: 'C', nat: 'NO', from: 'Asgard', ht: 80, wt: 260, tend: ['m_ravens', 'm_allfather', 'm_spear'], d: 'The Allfather traded an eye for wisdom. He sees the whole ice with the other one.' },
    { k: 'broccoli', n: 'Broccoli Man', pos: 'LW', nat: 'IT', from: 'A Vegetable Garden in Calabria', ht: 70, wt: 160, tend: ['m_greens', 'm_florets', 'm_superfood'], d: 'Eat your greens, kids. Ninety-nine percent water, one percent pure hockey.' },
    { k: 'marvin', n: 'Marvin', pos: 'D', nat: 'US', from: 'Sioux Falls, South Dakota', ht: 70, wt: 205, tend: ['m_dadstrength', 'm_beerleague', 'm_regular'], d: 'Marvin. Works in insurance. Nobody is sure how he got here, and honestly, neither is he.' },
    // unlocked by tapping, never from a pick: 1,000,000 taps in total
    { k: 'goldenboy', n: 'Goldenboy', pos: 'C', nat: 'CA', from: 'A Backyard Rink in Ontario', ht: 72, wt: 195, tend: ['m_golden', 'm_vision', 'm_captain'], unlock: 'taps', d: 'The best player who ever lived, and he knows it. Every attribute 99, every night.' }
  ];
  const MYTH_TAPS = 1000000;   // taps that unlock Goldenboy
  const MYTH_COLOR = '#f4f6fb';
  // signature tendencies: Mythicals only, never rolled, never rerolled
  const MYTH_TEND = {
    m_footprints: { n: 'Big footprints', good: true, d: 'Flattens anyone in the crease (+80% hits)', fx: { hits: 1.8 } },
    m_treeline: { n: 'Blocks out the sun', good: true, d: 'Gets in front of everything (+80% blocks)', fx: { blk: 1.8 } },
    m_elusive: { n: 'Never caught on camera', good: true, d: 'Referees never quite see him do it (−60% penalties)', fx: { pim: 0.4 } },
    m_foresight: { n: 'Seen it from above', good: true, d: 'Reads every play before it happens (+35% assists)', fx: { ast: 1.35 } },
    m_warp: { n: 'Warp speed', good: true, d: 'Faster than the eye can follow (+25% shots, +10% goals)', fx: { shot: 1.25, goal: 1.1 } },
    m_abduct: { n: 'Puck abduction', good: true, d: 'Pucks just vanish off opponents’ sticks (+20% defensive work)', fx: { back: 1.2 } },
    m_blessing: { n: 'Blessed posts', good: true, d: 'Blesses both posts before every game (+.005 SV%)', g: true, fx: { sv: 0.005 } },
    m_miracle: { n: 'Miracle worker', good: true, d: 'Rises to the biggest occasions (+.006 SV% in the playoffs)', g: true, fx: { po_sv: 0.006 } },
    m_infallible: { n: 'Infallible', good: true, d: 'Never lets in a soft one (+.003 SV%)', g: true, fx: { sv: 0.003 } },
    m_algorithm: { n: 'Shot algorithm', good: true, d: 'Calculates the perfect shot every time (+25% goal share)', fx: { goal: 1.25 } },
    m_nocode: { n: 'Penalties not in his code', good: true, d: 'Cannot break a rule he was never programmed with (−90% penalties)', fx: { pim: 0.1 } },
    m_bonjour: { n: 'Bonjour, hello', good: true, d: 'Greets every defender with a bodycheck (+50% hits)', fx: { hits: 1.5 } },
    m_spell: { n: 'Shield spell', good: true, d: 'Casts a shield over the net before every period (+.005 SV%)', g: true, fx: { sv: 0.005 } },
    m_crystal: { n: 'Crystal ball', good: true, d: 'Saw this playoff run coming centuries ago (+.006 SV% in the playoffs)', g: true, fx: { po_sv: 0.006 } },
    m_staff: { n: 'Long staff', good: true, d: 'Pokes pucks away before shooters can get there (+.003 SV%)', g: true, fx: { sv: 0.003 } },
    m_avalanche: { n: 'Avalanche', good: true, d: 'Buries anyone in his path (+60% hits, +10% defensive work)', fx: { hits: 1.6, back: 1.1 } },
    m_icevein: { n: 'Ice in his veins', good: true, d: 'Gets colder as the stakes rise (+25% goal share in the playoffs)', fx: { po_goal: 1.25 } },
    m_abominable: { n: 'Abominable', good: true, d: 'Opponents would rather not go near him (+50% blocks)', fx: { blk: 1.5 } },
    m_pest: { n: 'Pest', good: true, d: 'Gets under everyone’s skin, and sometimes his own (+40% hits, +50% penalties)', fx: { hits: 1.4, pim: 1.5 } },
    m_nocturnal: { n: 'Nocturnal', good: true, d: 'Strikes when nobody is looking (+15% goal share)', fx: { goal: 1.15 } },
    m_quick: { n: 'Gone in a flash', good: true, d: 'Darts in and out of the slot (+25% shots)', fx: { shot: 1.25 } },
    m_loch: { n: 'Home waters', good: true, d: 'Patrols the blue line like it is her loch (+60% blocks)', fx: { blk: 1.6 } },
    m_neck: { n: 'Long reach', good: true, d: 'That neck gets to pucks nobody else can (+20% defensive work, +15% assists)', fx: { back: 1.2, ast: 1.15 } },
    m_sightings: { n: 'Rare sightings', good: true, d: 'Pops up at the perfect moment (+20% goal share in the playoffs)', fx: { po_goal: 1.2 } },
    m_gifts: { n: 'Gifts for everyone', good: true, d: 'Every linemate gets something under the tree (+45% assists)', fx: { ast: 1.45 } },
    m_list: { n: 'Checking it twice', good: true, d: 'Knows exactly who has been naughty on defense (+15% defensive work)', fx: { back: 1.15 } },
    m_jolly: { n: 'Jolly', good: true, d: 'Keeps the whole bench smiling (+3% chemistry for his line or pair)', fx: { chem: 0.03 } },
    m_cookies: { n: 'A cookie for every point', good: true, d: 'Bakes a cookie for every point she scores, and she bakes a lot (+40% goal share, +35% assists)', fx: { goal: 1.4, ast: 1.35 } },
    m_knitting: { n: 'Knitting between periods', good: true, d: 'Calm, patient, never rattled (−60% penalties)', fx: { pim: 0.4 } },
    m_hugs: { n: 'Grandma hugs', good: true, d: 'Nobody fights on her line (+3% chemistry for her line)', fx: { chem: 0.03 } },
    m_onelove: { n: 'One love', good: true, d: 'Brings everyone on the ice together (+3% chemistry for his pair)', fx: { chem: 0.03 } },
    m_irie: { n: 'Irie', good: true, d: 'Nothing rattles him, ever (−60% penalties)', fx: { pim: 0.4 } },
    m_bobsled: { n: 'Bobsled legs', good: true, d: 'Pushes off like the start of a bobsled run (+25% shots, +10% defensive work)', fx: { shot: 1.25, back: 1.1 } },
    m_pack: { n: 'Pack hunter', good: true, d: 'Always knows where his linemates are (+30% assists, +10% goal share)', fx: { ast: 1.3, goal: 1.1 } },
    m_claw: { n: 'Sickle claw', good: true, d: 'Small, but nobody wants to go into the corner with him (+50% hits)', fx: { hits: 1.5 } },
    m_feathers: { n: 'Actually has feathers', good: true, d: 'Science says he has feathers. He takes it out on goalies (+25% shots)', fx: { shot: 1.25 } },
    m_naughty: { n: 'Naughty list', good: true, d: 'Punishes everyone on it, which is everyone (+80% hits, +30% penalties)', fx: { hits: 1.8, pim: 1.3 } },
    m_chains: { n: 'Rattling chains', good: true, d: 'Forwards hear him coming and turn back (+20% defensive work)', fx: { back: 1.2 } },
    m_birch: { n: 'Birch switch', good: true, d: 'Swats pucks out of the air (+60% blocks)', fx: { blk: 1.6 } },
    m_luck: { n: 'Luck of the Irish', good: true, d: 'Every bounce goes his way (+20% goal share)', fx: { goal: 1.2 } },
    m_potgold: { n: 'Pot of gold', good: true, d: 'Always finds the treasure when it matters most (+25% goal share in the playoffs)', fx: { po_goal: 1.25 } },
    m_rainbow: { n: 'Over the rainbow', good: true, d: 'Vanishes through traffic and reappears in the slot (+25% shots)', fx: { shot: 1.25 } },
    m_wrapped: { n: 'All wrapped up', good: true, d: 'Bandaged head to toe and feels nothing (+70% blocks)', fx: { blk: 1.7 } },
    m_ancient: { n: 'Ancient patience', good: true, d: 'Has waited three thousand years; he can wait out a cheap shot (\u221260% penalties)', fx: { pim: 0.4 } },
    m_curse: { n: 'The curse', good: true, d: 'Forwards who cross him start missing the net (+20% defensive work)', fx: { back: 1.2 } },
    m_garden: { n: 'Garden ornament', good: true, d: 'Nobody notices him until the puck is in the net (+15% goal share)', fx: { goal: 1.15 } },
    m_lowcentre: { n: 'Low centre of gravity', good: true, d: 'Impossible to knock over, easy to get under (+50% hits)', fx: { hits: 1.5 } },
    m_redhat: { n: 'Lucky red hat', good: true, d: 'Never loses a puck battle along the wall (+15% defensive work, +15% assists)', fx: { back: 1.15, ast: 1.15 } },
    m_ravens: { n: 'Two ravens', good: true, d: 'His ravens tell him where everyone is (+35% assists)', fx: { ast: 1.35 } },
    m_allfather: { n: 'Allfather', good: true, d: 'The whole bench follows his lead (+3% chemistry for his line)', fx: { chem: 0.03 } },
    m_spear: { n: 'Never misses', good: true, d: 'Like his spear, his shot always finds its mark (+20% goal share, +15% shots)', fx: { goal: 1.2, shot: 1.15 } },
    m_greens: { n: 'Eats his greens', good: true, d: 'Healthiest guy in the league, never runs out of legs (+15% defensive work, +10% shots)', fx: { back: 1.15, shot: 1.1 } },
    m_florets: { n: 'Bushy florets', good: true, d: 'That big green head gets into every passing lane (+60% blocks)', fx: { blk: 1.6 } },
    m_superfood: { n: 'Superfood', good: true, d: 'Packed with vitamins for a long playoff run (+20% goal share in the playoffs)', fx: { po_goal: 1.2 } },
    m_dadstrength: { n: 'Dad strength', good: true, d: 'Nobody knows where it comes from (+40% hits)', fx: { hits: 1.4 } },
    m_beerleague: { n: 'Beer league legend', good: true, d: 'Twenty years of Tuesday-night hockey taught him where to pass (+30% assists)', fx: { ast: 1.3 } },
    m_regular: { n: 'Just a regular guy', good: true, d: 'Polite to a fault. Says sorry after every hit (\u221250% penalties)', fx: { pim: 0.5 } },
    m_golden: { n: 'Golden touch', good: true, d: 'Everything he shoots seems to go in (+30% goal share)', fx: { goal: 1.3 } },
    m_vision: { n: 'Sees the whole ice', good: true, d: 'Finds passing lanes nobody else can see (+30% assists)', fx: { ast: 1.3 } },
    m_captain: { n: 'Born captain', good: true, d: 'Everyone plays better next to him (+3% chemistry for his line)', fx: { chem: 0.03 } }
  };
  Object.keys(MYTH_TEND).forEach(k => { TENDENCIES[k] = Object.assign({ myth: true, x: k }, MYTH_TEND[k]); });

  // ---------------------------------------------------------------- boosts
  const BOOSTS = [
    { k: 'sticks', n: 'Hot Sticks', d: '+6 Shooting for every skater', attr: 'shooting', amt: 6, mins: 5, cost: 900 },
    { k: 'lock', n: 'Lockdown', d: '+6 Defense for every skater', attr: 'defense', amt: 6, mins: 5, cost: 900 },
    { k: 'legs', n: 'Fresh Legs', d: '+6 Skating for every skater', attr: 'skating', amt: 6, mins: 5, cost: 700 },
    { k: 'wall', n: 'Brick Wall', d: '+6 to every goalie skill', goalie: true, amt: 6, mins: 5, cost: 1100 },
    { k: 'rush', n: 'Puck Rush', d: 'Doubles tap and passive income', income: 2, mins: 3, cost: 600 }
  ];

  // ---------------------------------------------------------------- divisions
  // 15 divisions, Rec League (15) to Elite (1). Ratings, payouts and playoff lengths step up between the old 8
  // waypoints; seasons are a little shorter than before so the longer climb keeps a similar pace
  const DIVISIONS = [
    { d: 15, n: 'Rec League', lo: 5, hi: 14, payout: 1.0, games: 16, series: 3 },
    { d: 14, n: 'Beer League', lo: 8, hi: 18, payout: 1.2, games: 18, series: 3 },
    { d: 13, n: 'Juniors B', lo: 11, hi: 21, payout: 1.4, games: 20, series: 3 },
    { d: 12, n: 'Juniors A', lo: 17, hi: 28, payout: 1.65, games: 22, series: 3 },
    { d: 11, n: 'Major Junior', lo: 22, hi: 34, payout: 1.9, games: 24, series: 5 },
    { d: 10, n: 'College', lo: 32, hi: 43, payout: 2.2, games: 28, series: 5 },
    { d: 9, n: 'Semi-Pro', lo: 42, hi: 52, payout: 2.5, games: 30, series: 5 },
    { d: 8, n: 'Minor League B', lo: 47, hi: 57, payout: 2.85, games: 34, series: 5 },
    { d: 7, n: 'Minor League A', lo: 52, hi: 62, payout: 3.2, games: 36, series: 5 },
    { d: 6, n: 'Pro B', lo: 57, hi: 67, payout: 3.6, games: 40, series: 5 },
    { d: 5, n: 'Pro', lo: 62, hi: 72, payout: 4.0, games: 42, series: 7 },
    { d: 4, n: 'Continental', lo: 67, hi: 77, payout: 4.5, games: 46, series: 7 },
    { d: 3, n: 'International', lo: 72, hi: 82, payout: 5.0, games: 52, series: 7 },
    { d: 2, n: 'World League', lo: 77, hi: 88, payout: 5.6, games: 56, series: 7 },
    { d: 1, n: 'Elite', lo: 82, hi: 94, payout: 6.2, games: 64, series: 7 }
  ];

  const CRESTS = ['shield', 'circle', 'diamond', 'star', 'wing', 'anchor', 'bolt', 'leaf', 'bear', 'wolf', 'hawk', 'flame', 'crown', 'mountain', 'sticks', 'wave'];
  const PATTERNS = ['plain', 'yoke', 'double', 'shoulder'];

  // ---------------------------------------------------------------- achievements (claimed by hand on the Trophies tab)
  // theme: the gear slot and shard pool an achievement pays out in, so the reward matches the feat
  const ACHIEVEMENTS = [
    { k: 'wins', n: 'Franchise wins', tiers: [10, 50, 100, 250, 500], theme: { slot: 'skates', pool: 'F' } },
    { k: 'streak', n: 'Win streak', tiers: [3, 5, 8, 12, 16], theme: { slot: 'helmet', pool: 'D' } },
    { k: 'hattricks', n: 'Hat tricks', tiers: [1, 5, 10, 25, 50], theme: { slot: 'stick', pool: 'F' } },
    { k: 'pgoals', n: 'Goals this franchise, one player', tiers: [10, 50, 100, 250, 400], theme: { slot: 'stick', pool: 'F' } },
    { k: 'ppoints', n: 'Points this franchise, one player', tiers: [25, 100, 250, 500, 800], theme: { slot: 'gloves', pool: 'F' } },
    { k: 'shutouts', n: 'Shutouts this franchise, one goalie', tiers: [1, 5, 10, 25, 40], theme: { kind: 'goalie', slot: 'pads', pool: 'G' } },
    { k: 'fifty', n: '50-goal seasons', tiers: [1, 3, 5, 10], theme: { slot: 'stick', pool: 'F' } },
    { k: 'hundred', n: '100-point seasons', tiers: [1, 3, 5, 10], theme: { slot: 'gloves', pool: 'F' } },
    { k: 'cups', n: 'Championships', tiers: [1, 3, 5, 10, 15], theme: { slot: 'helmet', pool: 'D' } },
    { k: 'sweeps', n: 'Playoff sweeps', tiers: [1, 5, 10, 25, 50], theme: { slot: 'skates', pool: 'G' } },
    { k: 'awards', n: 'Season awards won', tiers: [1, 5, 15, 40, 80], theme: { slot: 'gloves', pool: 'D' } },
    { k: 'gold', n: 'Hall of Famers made', tiers: [1, 3, 5, 10], theme: { slot: 'skates', pool: 'F' } },
    { k: 'seasons', n: 'Seasons played', tiers: [1, 5, 10, 20, 30], theme: { slot: 'skates', pool: 'D' } },
    { k: 'combo', n: 'Tap combo', tiers: [100, 250, 500, 1000], theme: { slot: 'gloves', pool: 'F' } }
  ];

  // ---------------------------------------------------------------- trophies
  // winning an award adds a permanent stat bonus to that player (stacks up to 5 times per award)
  const TROPHY_BONUS = {
    points: { hands: 2, passing: 1 }, goals: { shooting: 3 }, assists: { passing: 3 },
    gwins: { quickness: 2 }, mvp: { iq: 3 }, def: { defense: 3 }, goalie: { gloveHigh: 2, blockerHigh: 2 },
    twoway: { defense: 2, iq: 1 }, pomvp: { grit: 2, iq: 1 }
  };

  // ---------------------------------------------------------------- tuning
  // club facilities: long-term puck sinks. Max level rises as you climb divisions.
  const FACILITIES = [
    { k: 'train', n: 'Training Center', ic: 'dumbbell', per: 3, d: 'Player upgrades cost {v}% less' },
    { k: 'arena', n: 'Arena', ic: 'season', per: 6, d: 'Tap and passive income +{v}%' },
    { k: 'scout', n: 'Scouting Dept', ic: 'token', per: 1, d: 'Drafted and free-agent players rate +{v}; scouts see more on draft boards (more prospects to choose from, type at Lv 1, rarity at 3, an Overall range at 5 that shrinks to exact at 16)' },
    { k: 'equip', n: 'Equipment Room', ic: 'gear', per: 5, d: '{v}% of gear drops come one rarity higher' }
  ];
  const TUNING = {
    gameIntervalSec: 20, playoffGameSec: 24,
    comboDecayMs: 1200, comboMaxHits: 200, comboMaxMult: 5,
    starExp: 1.6, mismatchExp: 0.45, mismatchLo: 0.75, mismatchHi: 1.8, gammaShape: 6,
    offlineCapBase: 10, offlineCapMax: 40,
    costBase: 40, costGrowth: 1.075, costMult: 1,
    clickPerOvr: 0.25,      // pucks per tap = (1 + team ovr * this) * payout
    passivePerOvr: 0.7      // pucks per second = team ovr * this * payout
  };

  G.DATA = {
    NATIONS, NAMES, FEM_FIRST, CITY_BY_NAT, CITIES, MASCOTS, EXTRA_CITIES, EXTRA_MASCOTS, RARITY, RIDX, GOLD, FACILITIES, GOALIE_SHARD_MULT, PROMO_CAP,
    SKATER_ATTRS, GOALIE_ATTRS, ATTR_LABEL, OVR_W, TYPES, TYPE_ODDS,
    GEAR_SLOTS, GEAR_BANDS, XFACTORS, BOOSTS, DIVISIONS, TENDENCIES, MYTHICALS, MYTH_TAPS, MYTH_COLOR, CRESTS, PATTERNS,
    ACHIEVEMENTS, TROPHY_BONUS, TUNING
  };
})(window.BK = window.BK || {});
