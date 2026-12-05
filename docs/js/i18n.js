/* Franchise Hockey Tycoon — interface languages.
   The game is written in English. As each screen is drawn, every piece of text is swapped for the player's language:
   fixed text by exact match, and text with numbers or names in it by pattern. The dictionary lives here (the core
   words) and in i18n-ui.js, i18n-game.js and i18n-data.js, which add to it with BK.I18N.add.

   Dictionary format: 'English': [fr, de, sv, fi, cs, sk, ru]. A key with {} in it is a pattern: each {} matches any
   text, {n} matches only a number (for short keys like '{n} forward' that must not swallow a sentence), and {o}
   matches an English ordinal (1st, 2nd...) and captures its number. In the translations:
     {1} {2} ...      the captured text (itself translated when it is a known word, e.g. a division name; a list
                      "a, b" or a word followed by a number "Hat tricks 5" is translated piece by piece)
     {1o}             the captured number as an ordinal in the language (1er, 1., 1:a, 1-й...)
     {1~a|b|c}        the word form for the number in capture 1: one|other (fr, de, sv, fi) or one|few|many (cs, sk, ru)
     {1!}             the captured text exactly as written (player and team names)
   Anything inside an element with translate="no" is left alone. A parent with data-tr="key" looks up that key
   first, for short text that means two things (<th data-tr="SO (shutouts)">SO</th>).
   Translations are written for players and should still be read by native speakers before release. */
(function (G) {
  'use strict';
  const LANGS = [['en', 'English'], ['fr', 'Français'], ['de', 'Deutsch'], ['sv', 'Svenska'], ['fi', 'Suomi'], ['cs', 'Čeština'], ['sk', 'Slovenčina'], ['ru', 'Русский']];
  const ORDER = ['fr', 'de', 'sv', 'fi', 'cs', 'sk', 'ru'];
  // English: [fr, de, sv, fi, cs, sk, ru]
  const T = {
    'Team': ['Équipe', 'Team', 'Lag', 'Joukkue', 'Tým', 'Tím', 'Команда'],
    'Train': ['Entraîner', 'Training', 'Träna', 'Harjoittele', 'Trénink', 'Tréning', 'Тренировка'],
    'Season': ['Saison', 'Saison', 'Säsong', 'Kausi', 'Sezóna', 'Sezóna', 'Сезон'],
    'Office': ['Bureau', 'Büro', 'Kontor', 'Toimisto', 'Kancelář', 'Kancelária', 'Офис'],
    'Store': ['Boutique', 'Shop', 'Butik', 'Kauppa', 'Obchod', 'Obchod', 'Магазин'],
    'Trophies': ['Trophées', 'Trophäen', 'Troféer', 'Palkinnot', 'Trofeje', 'Trofeje', 'Трофеи'],
    'Settings': ['Réglages', 'Einstellungen', 'Inställningar', 'Asetukset', 'Nastavení', 'Nastavenia', 'Настройки'],
    'Lineup': ['Alignement', 'Aufstellung', 'Laguppställning', 'Kokoonpano', 'Sestava', 'Zostava', 'Состав'],
    'Bench': ['Banc', 'Bank', 'Bänk', 'Vaihtopenkki', 'Střídačka', 'Striedačka', 'Скамейка'],
    'History': ['Historique', 'Chronik', 'Historik', 'Historia', 'Historie', 'História', 'История'],
    'Coach': ['Entraîneur', 'Trainer', 'Tränare', 'Valmentaja', 'Trenér', 'Tréner', 'Тренер'],
    'Saves': ['Sauvegardes', 'Spielstände', 'Sparade', 'Tallennukset', 'Uložené hry', 'Uložené hry', 'Сохранения'],
    'Jersey + Logo': ['Maillot + logo', 'Trikot + Logo', 'Tröja + logga', 'Paita + logo', 'Dres + logo', 'Dres + logo', 'Форма + логотип'],
    'Edit lines': ['Modifier les lignes', 'Reihen ändern', 'Ändra kedjor', 'Muokkaa ketjuja', 'Upravit formace', 'Upraviť formácie', 'Изменить звенья'],
    'Done': ['Terminé', 'Fertig', 'Klar', 'Valmis', 'Hotovo', 'Hotovo', 'Готово'],
    'Chem details': ['Détails de chimie', 'Chemie-Details', 'Kemidetaljer', 'Kemian tiedot', 'Detaily chemie', 'Detaily chémie', 'Детали сыгранности'],
    'Auto-equip gear': ['Équiper automatiquement', 'Automatisch ausrüsten', 'Utrusta automatiskt', 'Varusta automaattisesti', 'Automaticky vybavit', 'Automaticky vybaviť', 'Автоэкипировка'],
    'Auto-train': ['Entraînement auto', 'Auto-Training', 'Autoträna', 'Automaattinen harjoitus', 'Automatický trénink', 'Automatický tréning', 'Автотренировка'],
    'Re-fit all gear': ['Rééquiper tout', 'Alles neu ausrüsten', 'Utrusta om allt', 'Varusta kaikki uudelleen', 'Znovu vybavit vše', 'Znovu vybaviť všetko', 'Переодеть всех'],
    'Line 1': ['Ligne 1', 'Reihe 1', 'Kedja 1', 'Ketju 1', 'Formace 1', 'Formácia 1', 'Звено 1'],
    'Line 2': ['Ligne 2', 'Reihe 2', 'Kedja 2', 'Ketju 2', 'Formace 2', 'Formácia 2', 'Звено 2'],
    'Line 3': ['Ligne 3', 'Reihe 3', 'Kedja 3', 'Ketju 3', 'Formace 3', 'Formácia 3', 'Звено 3'],
    'Line 4': ['Ligne 4', 'Reihe 4', 'Kedja 4', 'Ketju 4', 'Formace 4', 'Formácia 4', 'Звено 4'],
    'team ovr': ['note équipe', 'Team-Wert', 'lagbetyg', 'joukkueen taso', 'síla týmu', 'sila tímu', 'рейтинг'],
    'titles': ['titres', 'Titel', 'titlar', 'mestaruudet', 'tituly', 'tituly', 'титулы'],
    'overall': ['global', 'Gesamt', 'totalt', 'kokonais', 'celkem', 'celkovo', 'общий'],
    'Attributes': ['Attributs', 'Attribute', 'Egenskaper', 'Ominaisuudet', 'Atributy', 'Atribúty', 'Характеристики'],
    'Equipment': ['Équipement', 'Ausrüstung', 'Utrustning', 'Varusteet', 'Výstroj', 'Výstroj', 'Экипировка'],
    'Traits': ['Talents', 'Eigenschaften', 'Särdrag', 'Erikoiskyvyt', 'Vlastnosti', 'Vlastnosti', 'Особенности'],
    'Rarity': ['Rareté', 'Seltenheit', 'Sällsynthet', 'Harvinaisuus', 'Vzácnost', 'Vzácnosť', 'Редкость'],
    'Season by season': ['Saison par saison', 'Saison für Saison', 'Säsong för säsong', 'Kausi kaudelta', 'Sezóna po sezóně', 'Sezóna po sezóne', 'По сезонам'],
    'Move in lineup': ['Déplacer', 'In der Aufstellung bewegen', 'Flytta i laget', 'Siirrä kokoonpanossa', 'Přesunout v sestavě', 'Presunúť v zostave', 'Переместить в составе'],
    'Captain': ['Capitaine', 'Kapitän', 'Lagkapten', 'Kapteeni', 'Kapitán', 'Kapitán', 'Капитан'],
    'Alternate': ['Assistant', 'Assistent', 'Assisterande', 'Varakapteeni', 'Asistent', 'Asistent', 'Ассистент'],
    'Leadership': ['Leadership', 'Führung', 'Ledarskap', 'Johtajuus', 'Vedení', 'Vedenie', 'Лидерство'],
    'Make captain': ['Nommer capitaine', 'Zum Kapitän machen', 'Gör till kapten', 'Nimeä kapteeniksi', 'Jmenovat kapitánem', 'Menovať kapitánom', 'Назначить капитаном'],
    'Make alternate': ['Nommer adjoint', 'Zum Assistenten machen', 'Gör till assisterande', 'Nimeä varakapteeniksi', 'Jmenovat asistentem', 'Menovať asistentom', 'Назначить ассистентом'],
    'Name': ['Nom', 'Name', 'Namn', 'Nimi', 'Jméno', 'Meno', 'Имя'],
    'Look': ['Apparence', 'Aussehen', 'Utseende', 'Ulkonäkö', 'Vzhled', 'Vzhľad', 'Внешность'],
    'Hair': ['Cheveux', 'Haare', 'Hår', 'Hiukset', 'Vlasy', 'Vlasy', 'Волосы'],
    'Skin': ['Peau', 'Haut', 'Hud', 'Iho', 'Pleť', 'Pleť', 'Кожа'],
    'Beard': ['Barbe', 'Bart', 'Skägg', 'Parta', 'Vousy', 'Brada', 'Борода'],
    'Save': ['Enregistrer', 'Speichern', 'Spara', 'Tallenna', 'Uložit', 'Uložiť', 'Сохранить'],
    'Man': ['Homme', 'Mann', 'Man', 'Mies', 'Muž', 'Muž', 'Мужчина'],
    'Woman': ['Femme', 'Frau', 'Kvinna', 'Nainen', 'Žena', 'Žena', 'Женщина'],
    'Men': ['Hommes', 'Männer', 'Herrar', 'Miehet', 'Muži', 'Muži', 'Мужчины'],
    'Women': ['Femmes', 'Frauen', 'Damer', 'Naiset', 'Ženy', 'Ženy', 'Женщины'],
    'Mixed': ['Mixte', 'Gemischt', 'Blandat', 'Sekoitettu', 'Smíšené', 'Zmiešané', 'Смешанные'],
    'Language': ['Langue', 'Sprache', 'Språk', 'Kieli', 'Jazyk', 'Jazyk', 'Язык'],
    'Sound effects': ['Effets sonores', 'Soundeffekte', 'Ljudeffekter', 'Äänitehosteet', 'Zvukové efekty', 'Zvukové efekty', 'Звуковые эффекты'],
    'Music': ['Musique', 'Musik', 'Musik', 'Musiikki', 'Hudba', 'Hudba', 'Музыка'],
    'Goal horn': ['Sirène de but', 'Torhupe', 'Målsiren', 'Maalitorvi', 'Gólová siréna', 'Gólová siréna', 'Сирена гола'],
    'Volume': ['Volume', 'Lautstärke', 'Volym', 'Äänenvoimakkuus', 'Hlasitost', 'Hlasitosť', 'Громкость'],
    'Text size': ['Taille du texte', 'Textgröße', 'Textstorlek', 'Tekstin koko', 'Velikost textu', 'Veľkosť textu', 'Размер текста'],
    'Small': ['Petit', 'Klein', 'Liten', 'Pieni', 'Malý', 'Malý', 'Мелкий'],
    'Normal': ['Normal', 'Normal', 'Normal', 'Normaali', 'Normální', 'Normálny', 'Средний'],
    'Large': ['Grand', 'Groß', 'Stor', 'Suuri', 'Velký', 'Veľký', 'Крупный'],
    'Extra large': ['Très grand', 'Sehr groß', 'Extra stor', 'Erittäin suuri', 'Extra velký', 'Extra veľký', 'Очень крупный'],
    'Players you draft and face': ['Joueurs repêchés et adversaires', 'Gedraftete Spieler und Gegner', 'Spelare du draftar och möter', 'Varattavat pelaajat ja vastustajat', 'Draftovaní hráči a soupeři', 'Draftovaní hráči a súperi', 'Игроки драфта и соперники'],
    'Notifications': ['Notifications', 'Benachrichtigungen', 'Aviseringar', 'Ilmoitukset', 'Oznámení', 'Upozornenia', 'Уведомления'],
    'Owner tips': ['Conseils du propriétaire', 'Tipps vom Besitzer', 'Ägarens tips', 'Omistajan vinkit', 'Tipy majitele', 'Tipy majiteľa', 'Советы владельца'],
    'How to play': ['Comment jouer', 'Spielanleitung', 'Så spelar du', 'Pelin ohjeet', 'Jak hrát', 'Ako hrať', 'Как играть'],
    'Delete save and start over': ['Effacer et recommencer', 'Spielstand löschen und neu beginnen', 'Radera och börja om', 'Poista tallennus ja aloita alusta', 'Smazat a začít znovu', 'Zmazať a začať odznova', 'Удалить и начать заново'],
    'Free agents': ['Agents libres', 'Freie Spieler', 'Kontraktslösa', 'Vapaat pelaajat', 'Volní hráči', 'Voľní hráči', 'Свободные агенты'],
    'Draft picks': ['Choix au repêchage', 'Draft-Picks', 'Draftval', 'Varausvuorot', 'Draftové volby', 'Draftové voľby', 'Выборы драфта'],
    'Draft': ['Repêcher', 'Draften', 'Drafta', 'Varaa', 'Draftovat', 'Draftovať', 'Выбрать'],
    'Boosts': ['Bonus', 'Boosts', 'Boostar', 'Tehosteet', 'Bonusy', 'Bonusy', 'Бусты'],
    'Gear market': ['Marché d’équipement', 'Ausrüstungsmarkt', 'Utrustningsmarknad', 'Varustemarkkinat', 'Trh s výstrojí', 'Trh s výstrojom', 'Рынок экипировки'],
    'Buy extra picks': ['Acheter des choix', 'Extra-Picks kaufen', 'Köp extra draftval', 'Osta lisävuoroja', 'Koupit volby navíc', 'Kúpiť voľby navyše', 'Купить доп. выборы'],
    'Facilities': ['Installations', 'Anlagen', 'Anläggningar', 'Tilat', 'Zázemí', 'Zázemie', 'Инфраструктура'],
    'Trade desk': ['Bureau des échanges', 'Transfermarkt', 'Bytesbord', 'Pelaajakaupat', 'Výměny', 'Výmeny', 'Обмены'],
    'Shard exchange': ['Échange d’éclats', 'Splitter-Tausch', 'Skärvbyte', 'Sirpalevaihto', 'Výměna střepů', 'Výmena črepov', 'Обмен осколков'],
    'Matched fusing': ['Fusion ciblée', 'Gezieltes Fusionieren', 'Matchad sammanslagning', 'Kohdistettu yhdistäminen', 'Cílené slučování', 'Cielené spájanie', 'Точное слияние'],
    'Clean up locker': ['Ranger le vestiaire', 'Kabine aufräumen', 'Städa förrådet', 'Siivoa pukukoppi', 'Uklidit šatnu', 'Upratať šatňu', 'Убрать раздевалку'],
    'Daily rewards': ['Récompenses quotidiennes', 'Tägliche Belohnungen', 'Dagliga belöningar', 'Päivittäiset palkinnot', 'Denní odměny', 'Denné odmeny', 'Ежедневные награды'],
    'Ready to claim': ['À réclamer', 'Bereit zum Abholen', 'Redo att hämta', 'Valmiina lunastettavaksi', 'Připraveno k vyzvednutí', 'Pripravené na vyzdvihnutie', 'Готово к получению'],
    'Claim': ['Réclamer', 'Abholen', 'Hämta', 'Lunasta', 'Vyzvednout', 'Vyzdvihnúť', 'Забрать'],
    'Play': ['Jouer', 'Spielen', 'Spela', 'Pelaa', 'Hrát', 'Hrať', 'Играть'],
    'Close': ['Fermer', 'Schließen', 'Stäng', 'Sulje', 'Zavřít', 'Zavrieť', 'Закрыть'],
    'Back': ['Retour', 'Zurück', 'Tillbaka', 'Takaisin', 'Zpět', 'Späť', 'Назад'],
    'Later': ['Plus tard', 'Später', 'Senare', 'Myöhemmin', 'Později', 'Neskôr', 'Позже'],
    'Next': ['Suivant', 'Weiter', 'Nästa', 'Seuraava', 'Další', 'Ďalej', 'Далее'],
    'Let’s go': ['C’est parti', 'Los geht’s', 'Nu kör vi', 'Mennään', 'Jdeme na to', 'Ideme na to', 'Поехали'],
    'Welcome back': ['Bon retour', 'Willkommen zurück', 'Välkommen tillbaka', 'Tervetuloa takaisin', 'Vítej zpět', 'Vitaj späť', 'С возвращением'],
    'While you were away': ['Pendant votre absence', 'Während du weg warst', 'Medan du var borta', 'Poissa ollessasi', 'Během tvé nepřítomnosti', 'Počas tvojej neprítomnosti', 'Пока вас не было'],
    'Keep drafting': ['Continuer', 'Weiter draften', 'Fortsätt drafta', 'Jatka varaamista', 'Pokračovat v draftu', 'Pokračovať v drafte', 'Продолжить драфт'],
    'See the bench': ['Voir le banc', 'Zur Bank', 'Se bänken', 'Katso penkki', 'Zobrazit střídačku', 'Zobraziť striedačku', 'К скамейке'],
    'Playoffs': ['Séries', 'Playoffs', 'Slutspel', 'Pudotuspelit', 'Play-off', 'Play-off', 'Плей-офф'],
    'Standings': ['Classement', 'Tabelle', 'Tabell', 'Sarjataulukko', 'Tabulka', 'Tabuľka', 'Турнирная таблица'],
    'Schedule': ['Calendrier', 'Spielplan', 'Spelschema', 'Otteluohjelma', 'Rozpis', 'Rozpis', 'Расписание'],
    'GOAL!': ['BUT !', 'TOR!', 'MÅL!', 'MAALI!', 'GÓL!', 'GÓL!', 'ГОЛ!'],
    'GOALIE GOAL!': ['BUT DU GARDIEN !', 'TORWART-TOR!', 'MÅLVAKTSMÅL!', 'MAALIVAHDIN MAALI!', 'GÓL BRANKÁŘE!', 'GÓL BRANKÁRA!', 'ГОЛ ВРАТАРЯ!'],
    'EMPTY NET': ['FILET DÉSERT', 'LEERES TOR', 'TOM KASSE', 'TYHJÄ MAALI', 'PRÁZDNÁ BRÁNA', 'PRÁZDNA BRÁNA', 'ПУСТЫЕ ВОРОТА'],
    'Legendary': ['Légendaire', 'Legendär', 'Legendarisk', 'Legendaarinen', 'Legendární', 'Legendárny', 'Легендарный'],
    'Epic': ['Épique', 'Episch', 'Episk', 'Eeppinen', 'Epický', 'Epický', 'Эпический'],
    'Rare': ['Rare', 'Selten', 'Sällsynt', 'Harvinainen', 'Vzácný', 'Vzácny', 'Редкий'],
    'Uncommon': ['Peu commun', 'Ungewöhnlich', 'Ovanlig', 'Epätavallinen', 'Neobvyklý', 'Neobvyklý', 'Необычный'],
    'Common': ['Commun', 'Gewöhnlich', 'Vanlig', 'Tavallinen', 'Běžný', 'Bežný', 'Обычный'],
    'Mythical': ['Mythique', 'Mythisch', 'Mytisk', 'Myyttinen', 'Mýtický', 'Mýtický', 'Мифический'],
    'Forward': ['Attaquant', 'Stürmer', 'Forward', 'Hyökkääjä', 'Útočník', 'Útočník', 'Нападающий'],
    'Goalie': ['Gardien', 'Torwart', 'Målvakt', 'Maalivahti', 'Brankář', 'Brankár', 'Вратарь'],
    'Promote': ['Promouvoir', 'Befördern', 'Befordra', 'Ylennä', 'Povýšit', 'Povýšiť', 'Повысить'],
    'Equip': ['Équiper', 'Ausrüsten', 'Utrusta', 'Varusta', 'Vybavit', 'Vybaviť', 'Надеть'],
    'Unequip': ['Retirer', 'Ablegen', 'Ta av', 'Riisu', 'Sundat', 'Zložiť', 'Снять'],
    'Salvage': ['Recycler', 'Verwerten', 'Återvinn', 'Pura', 'Rozebrat', 'Rozobrať', 'Разобрать'],
    'Salvage all': ['Tout recycler', 'Alles verwerten', 'Återvinn allt', 'Pura kaikki', 'Rozebrat vše', 'Rozobrať všetko', 'Разобрать всё'],
    'Free': ['Gratuit', 'Gratis', 'Gratis', 'Ilmainen', 'Zdarma', 'Zadarmo', 'Бесплатно'],
    'Sold': ['Vendu', 'Verkauft', 'Såld', 'Myyty', 'Prodáno', 'Predané', 'Продано'],
    'Signed': ['Signé', 'Unterschrieben', 'Signerad', 'Sopimus tehty', 'Podepsán', 'Podpísaný', 'Подписан'],
    'Franchise store': ['Boutique de la franchise', 'Franchise-Shop', 'Franchisebutik', 'Seuran kauppa', 'Obchod franšízy', 'Obchod franšízy', 'Магазин франшизы'],
    'Collection': ['Collection', 'Sammlung', 'Samling', 'Kokoelma', 'Sbírka', 'Zbierka', 'Коллекция'],
    'Support the game': ['Soutenir le jeu', 'Das Spiel unterstützen', 'Stöd spelet', 'Tue peliä', 'Podpořit hru', 'Podporiť hru', 'Поддержать игру'],
    'Developer': ['Développeur', 'Entwickler', 'Utvecklare', 'Kehittäjä', 'Vývojář', 'Vývojár', 'Разработчик'],
    'combo': ['combo', 'Kombo', 'kombo', 'kombo', 'kombo', 'kombo', 'комбо'],
    'multiplier': ['multiplicateur', 'Multiplikator', 'multiplikator', 'kerroin', 'násobič', 'násobič', 'множитель'],
    'Drop the puck': ['Mise au jeu', 'Bully', 'Nedsläpp', 'Aloitus', 'Vhazování', 'Vhadzovanie', 'Вбрасывание'],
    'Shuffle name': ['Nom au hasard', 'Zufälliger Name', 'Slumpa namn', 'Arvo nimi', 'Náhodné jméno', 'Náhodné meno', 'Случайное имя'],
    'Club name': ['Nom du club', 'Vereinsname', 'Klubbnamn', 'Seuran nimi', 'Název klubu', 'Názov klubu', 'Название клуба'],
    'Colours': ['Couleurs', 'Farben', 'Färger', 'Värit', 'Barvy', 'Farby', 'Цвета'],
    'Pattern': ['Motif', 'Muster', 'Mönster', 'Kuvio', 'Vzor', 'Vzor', 'Узор'],
    'Crest': ['Écusson', 'Wappen', 'Emblem', 'Tunnus', 'Znak', 'Znak', 'Эмблема'],
    'Favourite hockey country': ['Pays de hockey préféré', 'Lieblings-Eishockeyland', 'Favoritland i hockey', 'Suosikkimaa', 'Oblíbená hokejová země', 'Obľúbená hokejová krajina', 'Любимая хоккейная страна'],
    'Primary': ['Principale', 'Primär', 'Primär', 'Pää', 'Hlavní', 'Hlavná', 'Основной'],
    'Secondary': ['Secondaire', 'Sekundär', 'Sekundär', 'Toissijainen', 'Vedlejší', 'Vedľajšia', 'Вторичный'],
    'Accent': ['Liseré', 'Akzent', 'Detalj', 'Korostus', 'Doplňková', 'Doplnková', 'Акцент'],
    // second pass: the rest of the short labels on the main tabs
    'Chem': ['Chimie', 'Chemie', 'Kemi', 'Kemia', 'Chemie', 'Chémia', 'Сыгранность'],
    'better gear': ['meilleur équipement', 'bessere Ausrüstung', 'bättre utrustning', 'parempi varuste', 'lepší výstroj', 'lepšia výstroj', 'лучшая экипировка'],
    'can train': ['peut s’entraîner', 'kann trainieren', 'kan träna', 'voi harjoitella', 'může trénovat', 'môže trénovať', 'можно тренировать'],
    'can promote': ['peut être promu', 'kann befördert werden', 'kan befordras', 'voi ylentää', 'lze povýšit', 'možno povýšiť', 'можно повысить'],
    'Starter': ['Partant', 'Stammtorwart', 'Förstemålvakt', 'Ykkösvahti', 'Jednička', 'Jednotka', 'Основной'],
    'Backup': ['Auxiliaire', 'Ersatztorwart', 'Andremålvakt', 'Kakkosvahti', 'Dvojka', 'Dvojka', 'Запасной'],
    'Shooting Drill': ['Exercice de tir', 'Schussübung', 'Skottövning', 'Laukausharjoitus', 'Střelecký dril', 'Strelecký dril', 'Бросковое упражнение'],
    'Hold to tap': ['Maintenir pour taper', 'Halten zum Tippen', 'Håll för att trycka', 'Pidä pohjassa', 'Podrž pro klepání', 'Podrž na ťukanie', 'Удерживайте для нажатий'],
    'Free Puck Rush': ['Ruée de rondelles gratuite', 'Gratis Puck-Rausch', 'Gratis puckrusch', 'Ilmainen kiekkoryntäys', 'Puková smršť zdarma', 'Puková smršť zadarmo', 'Бесплатный шайбопад'],
    'Puck Rush': ['Ruée de rondelles', 'Puck-Rausch', 'Puckrusch', 'Kiekkoryntäys', 'Puková smršť', 'Puková smršť', 'Шайбопад'],
    'Round 1': ['1er tour', 'Runde 1', 'Omgång 1', '1. kierros', '1. kolo', '1. kolo', '1-й раунд'],
    'Round 2': ['2e tour', 'Runde 2', 'Omgång 2', '2. kierros', '2. kolo', '2. kolo', '2-й раунд'],
    'Conference Finals': ['Finale d’association', 'Conference-Finale', 'Konferensfinal', 'Konferenssifinaali', 'Finále konference', 'Finále konferencie', 'Финал конференции'],
    'Finals': ['Finale', 'Finale', 'Final', 'Finaali', 'Finále', 'Finále', 'Финал'],
    'Tied': ['Égalité', 'Unentschieden', 'Lika', 'Tasan', 'Nerozhodně', 'Nerozhodne', 'Ничья'],
    'Skip': ['Passer', 'Überspringen', 'Hoppa över', 'Ohita', 'Přeskočit', 'Preskočiť', 'Пропустить'],
    'Top 8 make the playoffs': ['Les 8 premiers vont en séries', 'Die Top 8 erreichen die Playoffs', 'Topp 8 går till slutspel', 'Kahdeksan parasta pääsee pudotuspeleihin', 'Prvních 8 postupuje do play-off', 'Prvých 8 postupuje do play-off', 'Топ-8 выходят в плей-офф'],
    'Playoff line': ['Limite des séries', 'Playoff-Grenze', 'Slutspelsstrecket', 'Pudotuspeliraja', 'Hranice play-off', 'Hranica play-off', 'Черта плей-офф'],
    'Team leaders': ['Meneurs de l’équipe', 'Teambeste', 'Lagets bästa', 'Joukkueen parhaat', 'Nejlepší v týmu', 'Najlepší v tíme', 'Лидеры команды'],
    'Goals': ['Buts', 'Tore', 'Mål', 'Maalit', 'Góly', 'Góly', 'Голы'],
    'Assists': ['Passes', 'Vorlagen', 'Assist', 'Syötöt', 'Asistence', 'Asistencie', 'Передачи'],
    'Points': ['Points', 'Punkte', 'Poäng', 'Pisteet', 'Body', 'Body', 'Очки'],
    'Penalty minutes': ['Minutes de pénalité', 'Strafminuten', 'Utvisningsminuter', 'Jäähyminuutit', 'Trestné minuty', 'Trestné minúty', 'Штрафные минуты'],
    'Plus-minus': ['Plus-minus', 'Plus-Minus', 'Plus/minus', 'Plus-miinus', 'Plus-minus', 'Plus-mínus', 'Плюс-минус'],
    'Save %': ['% d’arrêts', 'Fangquote', 'Räddningsprocent', 'Torjuntaprosentti', 'Úspěšnost zákroků', 'Úspešnosť zákrokov', '% отражённых'],
    'Training Center': ['Centre d’entraînement', 'Trainingszentrum', 'Träningscenter', 'Harjoituskeskus', 'Tréninkové centrum', 'Tréningové centrum', 'Тренировочный центр'],
    'Arena': ['Aréna', 'Arena', 'Arena', 'Areena', 'Aréna', 'Aréna', 'Арена'],
    'Scouting Dept': ['Dépistage', 'Scouting-Abteilung', 'Scoutavdelning', 'Kykyjenetsintä', 'Skautské oddělení', 'Skautské oddelenie', 'Скаутский отдел'],
    'Equipment Room': ['Salle d’équipement', 'Ausrüstungsraum', 'Materialrum', 'Varustehuone', 'Výstrojna', 'Výstrojňa', 'Экипировочная'],
    'Trade in players': ['Échanger des joueurs', 'Spieler eintauschen', 'Byt in spelare', 'Vaihda pelaajia', 'Vyměnit hráče', 'Vymeniť hráčov', 'Обменять игроков'],
    'Choose players': ['Choisir des joueurs', 'Spieler wählen', 'Välj spelare', 'Valitse pelaajat', 'Vybrat hráče', 'Vybrať hráčov', 'Выбрать игроков'],
    'Three for one Legendary': ['Trois pour un Légendaire', 'Drei für einen Legendären', 'Tre för en legendarisk', 'Kolme yhteen legendaariseen', 'Tři za jednoho legendárního', 'Traja za jedného legendárneho', 'Три за одного легендарного'],
    'Choose 3': ['Choisir 3', '3 wählen', 'Välj 3', 'Valitse 3', 'Vybrat 3', 'Vybrať 3', 'Выбрать 3'],
    'Clean up': ['Ranger', 'Aufräumen', 'Städa', 'Siivoa', 'Uklidit', 'Upratať', 'Убрать'],
    'Auto-scrap new drops': ['Recycler automatiquement les nouveautés', 'Neue Funde automatisch verwerten', 'Återvinn nya fynd automatiskt', 'Pura uudet löydöt automaattisesti', 'Automaticky rozebírat nové kusy', 'Automaticky rozoberať nové kusy', 'Авторазбор новых вещей'],
    'Off': ['Désactivé', 'Aus', 'Av', 'Pois', 'Vyp.', 'Vyp.', 'Выкл.'],
    'Forward shards': ['Éclats d’attaquant', 'Stürmer-Splitter', 'Forwardskärvor', 'Hyökkääjäsirpaleet', 'Střepy útočníků', 'Črepy útočníkov', 'Осколки нападающих'],
    'Defense shards': ['Éclats de défenseur', 'Verteidiger-Splitter', 'Backskärvor', 'Puolustajasirpaleet', 'Střepy obránců', 'Črepy obrancov', 'Осколки защитников'],
    'Goalie shards': ['Éclats de gardien', 'Torwart-Splitter', 'Målvaktsskärvor', 'Maalivahtisirpaleet', 'Střepy brankářů', 'Črepy brankárov', 'Осколки вратарей'],
    'tape': ['ruban', 'Klebeband', 'tejp', 'teippi', 'páska', 'páska', 'лента'],
    // ­ marks where a long compound may break with a hyphen when the label is narrow (the wallet chips)
    'picks': ['choix', 'Wahlrechte', 'draftval', 'varaus­vuorot', 'volby v draftu', 'voľby v drafte', 'выборы драфта'],
    'spare gear': ['équipement en réserve', 'Ersatz­ausrüstung', 'reserv­utrustning', 'vara­varusteet', 'náhradní výstroj', 'náhradná výstroj', 'запасная экипировка'],
    'Watch ad': ['Voir une pub', 'Werbung ansehen', 'Se reklam', 'Katso mainos', 'Zhlédnout reklamu', 'Pozrieť reklamu', 'Смотреть рекламу'],
    'Hot Sticks': ['Bâtons chauds', 'Heiße Schläger', 'Heta klubbor', 'Kuumat mailat', 'Horké hokejky', 'Horúce hokejky', 'Горячие клюшки'],
    'Lockdown': ['Verrouillage', 'Abriegeln', 'Låsning', 'Lukitus', 'Uzamčení', 'Uzamknutie', 'Глухая защита'],
    'Fresh Legs': ['Jambes fraîches', 'Frische Beine', 'Pigga ben', 'Tuoreet jalat', 'Svěží nohy', 'Svieže nohy', 'Свежие ноги'],
    'Brick Wall': ['Mur de briques', 'Mauer', 'Tegelvägg', 'Tiiliseinä', 'Zeď', 'Múr', 'Кирпичная стена'],
    'Achievements': ['Succès', 'Erfolge', 'Prestationer', 'Saavutukset', 'Úspěchy', 'Úspechy', 'Достижения'],
    'Win streak': ['Série de victoires', 'Siegesserie', 'Segersvit', 'Voittoputki', 'Vítězná série', 'Víťazná séria', 'Серия побед'],
    'Franchise wins': ['Victoires de la franchise', 'Franchise-Siege', 'Franchisesegrar', 'Seuran voitot', 'Výhry franšízy', 'Výhry franšízy', 'Победы франшизы'],
    'Hat tricks': ['Tours du chapeau', 'Hattricks', 'Hattrick', 'Hattrikit', 'Hattricky', 'Hetriky', 'Хет-трики'],
    'Championships': ['Championnats', 'Meisterschaften', 'Mästerskap', 'Mestaruudet', 'Tituly', 'Tituly', 'Чемпионства'],
    'Playoff sweeps': ['Balayages en séries', 'Playoff-Sweeps', 'Slutspelssvep', 'Puhtaat sarjavoitot', 'Série bez porážky', 'Série bez prehry', 'Сухие серии'],
    'Seasons played': ['Saisons jouées', 'Gespielte Saisons', 'Spelade säsonger', 'Pelatut kaudet', 'Odehrané sezóny', 'Odohrané sezóny', 'Сыграно сезонов'],
    'Franchise achievements': ['Succès de la franchise', 'Franchise-Erfolge', 'Franchiseprestationer', 'Seuran saavutukset', 'Úspěchy franšízy', 'Úspechy franšízy', 'Достижения франшизы'],
    'Trophy case': ['Vitrine des trophées', 'Trophäenschrank', 'Troféskåp', 'Palkintokaappi', 'Vitrína trofejí', 'Vitrína trofejí', 'Витрина трофеев'],
    'CHAMPIONS': ['CHAMPIONS', 'MEISTER', 'MÄSTARE', 'MESTARIT', 'ŠAMPIONI', 'ŠAMPIÓNI', 'ЧЕМПИОНЫ'],
    'Tap to continue': ['Touchez pour continuer', 'Tippen zum Fortfahren', 'Tryck för att fortsätta', 'Jatka napauttamalla', 'Klepnutím pokračuj', 'Ťuknutím pokračuj', 'Нажмите, чтобы продолжить'],
    'Late-round steal!': ['Aubaine de fin de repêchage !', 'Schnäppchen aus später Runde!', 'Fynd i sen runda!', 'Myöhäisen kierroksen löytö!', 'Úlovek z pozdního kola!', 'Úlovok z neskorého kola!', 'Находка позднего раунда!']
  };
  const LS = 'breakaway.lang';
  let lang = 'en';
  try { lang = localStorage.getItem(LS) || 'en'; } catch (e) { /* default */ }
  if (!LANGS.some(l => l[0] === lang)) lang = 'en';
  const li = () => ORDER.indexOf(lang);

  // ---------------------------------------------------------------- patterns
  const PAT = [];
  let patSorted = true;
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  function addPattern(k, v) {
    let re = '^', lit = 0, need = '';
    k.split(/(\{[on]?\})/).forEach(part => {
      if (part === '{}') re += '([\\s\\S]+?)';
      else if (part === '{o}') re += '(\\d+)(?:st|nd|rd|th)';
      else if (part === '{n}') re += '([+\\-−]?\\d[\\d.,\\u00a0]*[KMB]?)';
      else if (part) { re += reEsc(part); lit += part.length; if (part.trim().length > need.length) need = part.trim(); }
    });
    // a key added again replaces the earlier entry, the same as a fixed-text key does
    const old = PAT.findIndex(p => p.k === k); if (old >= 0) PAT.splice(old, 1);
    PAT.push({ k, re: new RegExp(re + '$'), v, lit, need });
    patSorted = false;
  }
  // player-type codes (SNP, OFD...) are swapped only where the game asks (a team called PLY must stay PLY)
  const AB = {};
  function addAb(d) { Object.assign(AB, d); }
  function ab(code) { const e = lang !== 'en' && AB[code]; return (e && e[li()]) || code; }
  function add(dict) {
    Object.keys(dict).forEach(k => { if (/\{[on]?\}/.test(k)) addPattern(k, dict[k]); else T[k] = dict[k]; });
    cache.clear();
  }
  // plural word forms: one|other, or one|few|many for Czech, Slovak and Russian
  function plural(c, forms) {
    const s = String(c).replace(/[\s,\u00a0]/g, ''), n = parseFloat(s);
    if (isNaN(n) || /[KMB]/i.test(s)) return forms[forms.length - 1];
    let i;
    if (lang === 'fr') i = n < 2 ? 0 : 1;
    else if (lang === 'cs' || lang === 'sk') i = n === 1 ? 0 : Number.isInteger(n) && n >= 2 && n <= 4 ? 1 : 2;
    else if (lang === 'ru') {
      if (!Number.isInteger(n)) i = 1;
      else { const a = n % 10, b = n % 100; i = a === 1 && b !== 11 ? 0 : a >= 2 && a <= 4 && (b < 12 || b > 14) ? 1 : 2; }
    } else i = n === 1 ? 0 : 1;
    return forms[Math.min(i, forms.length - 1)];
  }
  function ordinal(c) {
    const n = parseInt(c, 10); if (isNaN(n)) return c;
    if (lang === 'fr') return n === 1 ? '1er' : n + 'e';
    if (lang === 'sv') return n + ((n % 10 === 1 || n % 10 === 2) && n % 100 !== 11 && n % 100 !== 12 ? ':a' : ':e');
    if (lang === 'ru') return n + '-й';
    return n + '.';
  }
  function capture(c, depth) {
    const t = String(c).trim(); if (!t) return c;
    const o = /^(\d+)(st|nd|rd|th)$/.exec(t); if (o) return String(c).replace(t, ordinal(o[1]));
    if (!/[A-Za-z]/.test(t)) return c;
    return String(c).replace(t, () => part(t, depth + 1));
  }
  // a captured piece that is not a known word may be a list ("500 pucks, 25 F shards") or a name and a number ("Hat tricks 5")
  function part(t, depth) {
    // a list goes piece by piece when every piece is known, so "a 3rd-round pick, 2 4th-round picks" is not read as one phrase
    if (t.indexOf(', ') > 0 && !T[t]) {
      const ps = t.split(', '), out = ps.map(x => /[A-Za-z]/.test(x) ? part(x, depth) : x);
      if (out.every((x, i) => x !== ps[i] || !/[A-Za-z]/.test(x))) return out.join(', ');
    }
    const w = lookup(t, depth); if (w !== t) return w;
    const n = /^(.*[A-Za-z].*) ([\d.,]+[KMB]?)$/.exec(t);
    if (n) { const h = lookup(n[1], depth); if (h !== n[1]) return h + ' ' + n[2]; }
    return t;
  }
  function fill(v, m, depth) {
    return v.replace(/\{(\d)(o|!|~([^}]*))?\}/g, (all, n, kind, forms) => {
      const c = m[+n]; if (c == null) return all;
      if (kind === 'o') return ordinal(c);
      if (kind === '!') return c;   // a name: never translated
      if (forms !== undefined) return plural(c, forms.split('|'));
      return capture(c, depth);
    });
  }
  function lookup(k, depth) {
    const e = T[k]; if (e) return e[li()] || k;
    if (depth > 2) return k;
    if (!patSorted) { PAT.sort((a, b) => b.lit - a.lit); patSorted = true; }
    for (let i = 0; i < PAT.length; i++) {
      const p = PAT[i];
      if (p.need && k.indexOf(p.need) < 0) continue;
      const m = p.re.exec(k); if (!m) continue;
      const v = p.v[li()]; return v ? fill(v, m, depth) : k;
    }
    return k;
  }
  const cache = new Map();
  const MISS = new Set();
  let logMiss = false;
  try { logMiss = localStorage.getItem('breakaway.i18nmiss') === '1'; } catch (e) { /* off */ }
  function tr(s) {
    if (lang === 'en' || !s) return s;
    const k = s.trim(); if (!k || !/[A-Za-z]/.test(k)) return s;
    let out = cache.get(k);
    if (out === undefined) {
      out = lookup(k, 0);
      if (cache.size > 6000) cache.clear();
      cache.set(k, out);
      if (logMiss && out === k && /[a-z]{2}/.test(k)) MISS.add(k);
    }
    return out === k ? s : s.replace(k, () => out);
  }

  // ---------------------------------------------------------------- the page
  // every text node and label remembers its English, so switching languages (or back to English) always starts from it
  const ORIG = new WeakMap(), ATTRS = ['placeholder', 'aria-label', 'title'];
  function trText(node) {
    const cur = node.nodeValue; let rec = ORIG.get(node);
    if (!rec || cur !== rec.out) { rec = { en: cur, out: cur }; ORIG.set(node, rec); }
    // data-tr on the parent names a more specific key for short text that means two things (SO: shootout or shutout)
    const pe = node.parentNode, ctx = pe && pe.getAttribute && pe.getAttribute('data-tr');
    const out = lang === 'en' ? rec.en : tr(ctx && T[ctx] ? ctx : rec.en);
    rec.out = out;
    if (out !== cur) node.nodeValue = out;
  }
  function trAttrs(el) {
    let recs = null;
    for (let i = 0; i < ATTRS.length; i++) {
      const a = ATTRS[i]; if (!el.hasAttribute(a)) continue;
      recs = recs || ORIG.get(el) || {}; const cur = el.getAttribute(a);
      let rec = recs[a]; if (!rec || cur !== rec.out) rec = recs[a] = { en: cur, out: cur };
      const out = lang === 'en' ? rec.en : tr(rec.en);
      rec.out = out; if (out !== cur) el.setAttribute(a, out);
    }
    if (recs) ORIG.set(el, recs);
  }
  function walk(node) {
    if (node.nodeType === 3) { trText(node); return; }
    if (node.nodeType !== 1 || node.tagName === 'SCRIPT' || node.tagName === 'STYLE' || node.tagName === 'svg' || node.isContentEditable) return;
    if (node.getAttribute('translate') === 'no') return;   // player names and other text that must stay as written
    if (node.attributes && node.attributes.length) trAttrs(node);
    if (node.tagName === 'INPUT' || node.tagName === 'TEXTAREA') return;
    for (let c = node.firstChild; c; c = c.nextSibling) walk(c);
  }
  let obs = null;
  function start() {
    if (obs || !document.body) return;
    walk(document.body);
    obs = new MutationObserver(ms => ms.forEach(m => {
      if (m.type === 'characterData') walk(m.target); else m.addedNodes.forEach(walk);
    }));
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  function setLang(l) {
    if (!LANGS.some(x => x[0] === l)) return;
    lang = l; cache.clear();
    try { localStorage.setItem(LS, l); } catch (e) { /* ignore */ }
    document.documentElement.lang = l;
    if (document.body) { walk(document.body); start(); }
    // redraw the game screen so text drawn by code (type codes, the rink) follows too
    const app = document.getElementById('app');
    if (G.UI && G.UI.render && app && !app.classList.contains('hidden')) G.UI.render();
    if (G.UI && G.UI.fitText) requestAnimationFrame(() => G.UI.fitText());
  }
  document.documentElement.lang = lang;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  // t: for text that is not on the page (canvas, notifications); misses: untranslated text seen so far (developer check)
  G.I18N = { LANGS, setLang, add, addAb, ab, get lang() { return lang; }, t: s => tr(String(s)), misses: () => Array.from(MISS).sort() };
})(window.BK = window.BK || {});
