// Enhanced Music Player Application
class MusicPlayer {
    constructor() {
        this.audio = document.getElementById('audioPlayer');
        this.currentSongIndex = 0;
        this.isPlaying = false;
        this.isShuffled = false;
        this.isRepeating = false;
        this.volume = 0.5;
        this.currentView = 'home';
        this.currentPlaylist = null;
        
        // Enhanced song library with playlists
        this.playlists = {
            'chill-vibes': {
                name: 'Chill Vibes',
                description: 'Perfect songs for relaxation and focus',
                cover: 'chill-vibes-cover',
                icon: 'fas fa-leaf',
                songs: [
                    {
                        id: 1,
                        title: "All%20Hail%20The%20Tiger-Devara",
                        artist: "NTR",
                        album: "Devara",
                        duration: "4:23",
                        dateAdded: "2 days ago",
                        cover: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        url: "https://mp3teluguwap.net/mp3/2024/Devara/All%20Hail%20The%20Tiger.mp3"
                    },
                
                ]
            },
            'all-songs': [
                {
                    id: 101,
                    title: "All Hail The Tiger",
                    artist: "Devara",
                    duration: "4:12",
                    cover: "linear-gradient(45deg, #f093fb, #f5576c)",
                    url: "https://mp3teluguwap.net/mp3/2024/Devara/All%20Hail%20The%20Tiger.mp3"
                },
                {
                    id: 102,
                    title: "Red Sea",
                    artist: "Devara",
                    duration: "2:58",
                    cover: "linear-gradient(45deg, #4facfe, #00f2fe)",
                    url: "https://mp3teluguwap.net/mp3/2024/Devara/Red%20Sea.mp3"
                },
                {
                    id: 103,
                    title: "Nuvvunte Chaley",
                    artist: "Andra King Taluka - Ram",
                    duration: "3:45",
                    cover: "linear-gradient(45deg, #43e97b, #38f9d7)",
                    url: "https://mp3teluguwap.net/mp3/2025/Ak%20Thaluka/Nuvvunte%20Chaley.mp3"
                },
                {
                    id: 104,
                    title: "Hridayam Lopala",
                    artist: "Kingdom",
                    duration: "5:21",
                    cover: "linear-gradient(45deg, #fa709a, #fee140)",
                    url: "https://mp3teluguwap.net/mp3/2025/Kingdom/Hridayam%20Lopala.mp3"
                },
                {
                    id: 105,
                    title: "Anna Antene",
                    artist: "Kingdom",
                    duration: "4:03",
                    cover: "linear-gradient(45deg, #a8edea, #fed6e3)",
                    url: "https://mp3teluguwap.net/mp3/2025/Kingdom/Anna%20Antene.mp3"
                },
                {
                    id: 106,
                    title: "Prema Velluva",
                    artist: "Hit 3",
                    duration: "4:15",
                    cover: "linear-gradient(45deg, #d299c2, #fef9d7)",
                    url: "https://mp3teluguwap.net/mp3/2025/Hit%203/Prema%20Velluva.mp3"
                },
                {
                    id: 107,
                    title: "Gunde Jaari Gallanthayyinde",
                    artist: "Gunde Jaari Gallanthayyinde",
                    duration: "3:32",
                    cover: "linear-gradient(45deg, #89f7fe, #66a6ff)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/old/Telugu%202013/26%20-%20Gunde%20Jaari%20Gallanthayyinde%20(2013)/Gunde%20Jaari%20Gallanthayyinde%20-%20SenSongsmp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Radhe Govinda",
                    artist: "Indra",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/atoz/2000to2009/I/Indra%20(2002)/03%20-%20Radhe%20Govinda%20%20-%20SenSongsMp3.co.mp3"
                },
                {
                    id: 108,
                    title: "Vennelintha",
                    artist: "Thulasi",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/atoz/2000to2009/T/Thulasi%20(2007)/02%20-%20Vennelintha%20-%20SenSongsMp3.co.mp3"
                },
                {
                    id: 108,
                    title: "Girl Friend ",
                    artist: "Boys",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/atoz/2000to2009/B/Boys%20(2003)/03%20-%20Girl%20Friend%20%20-%20SenSongsMp3.co.mp3"
                },
                {
                    id: 108,
                    title: "Bommanu Geesthey ",
                    artist: "Bommarillu ",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/atoz/2000to2009/B/Bommarillu%20(2006)/Bommanu%20Geesthey-SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Niluvadhamu Ninu",
                    artist: "Nuvvostanante Nenoddantana ",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/atoz/2000to2009/N/Nuvvostanante%20Nenoddantana%20(2005)/01%20-%20Niluvadhamu%20Ninu%20Epudaina%20-%20SenSongsMp3.co.mp3"
                },
                {
                    id: 108,
                    title: "Vaalu Kanuladaanaa",
                    artist: "Premikula Roju",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/atoz/2000to2009/P/Premikula%20Roju%20%281999%29/Vaalu%20Kanuladaanaa%20-%20SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Chirunavve (Remix)",
                    artist: "Prema Kavali",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/old/Telugu%202011/05%20-%20Prema%20Kavali%20(2011)/Chirunavve%20(Remix)%20-%20SenSongsmp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Listen to My Hea",
                    artist: "Prema Kavali",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/old/Telugu%202011/05%20-%20Prema%20Kavali%20(2011)/Listen%20To%20My%20Heart%20-%20SenSongsmp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Manasantha",
                    artist: "Prema Kavali",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/old/Telugu%202011/05%20-%20Prema%20Kavali%20(2011)/Nuvve%20Nuvve%20-%20SenSongsmp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Chiru Chiru Chiru",
                    artist: "Awaara",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/old/Telugu%202010/52%20-%20Awaara%20(2010)/1-Chiru%20Chiru%20Chiru-SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Arere Vaanaa",
                    artist: "Awaara",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/old/Telugu%202010/52%20-%20Awaara%20(2010)/3-Arere%20Vaanaa-SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Oke Oka Jeevitham",
                    artist: "Mr.Nokia",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/old/Telugu%202012/05%20-%20Mr.%20Nokia%20(2012)/Oke%20Oka%20Jeevitham%20-%20SenSongsmp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Raaye Raaye",
                    artist: "Maryada Ramanna",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/old/Telugu%202010/39%20-%20Maryada%20Ramanna%20(2010)/Raaye%20Raaye%20-%20SenSongsmp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Arey Rey",
                    artist: "Happy Days",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/atoz/2000to2009/H/Happy%20Days%20(2007)/01%20-%20Arey%20Rey%20-%20SenSongsMp3.co.mp3"
                },
                {
                    id: 108,
                    title: "O My Friend",
                    artist: "Happy Days",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/atoz/2000to2009/H/Happy%20Days%20(2007)/05%20-%20O%20My%20Friend%20%20-%20SenSongsMp3.co.mp3"
                },
                {
                    id: 108,
                    title: "Thu Go Jilla ",
                    artist: "Rama Rama Krishna Krishna",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/old/Telugu%202010/28%20-%20Rama%20Rama%20Krishna%20Krishna%20(2010)/Thu%20Go%20Jilla%20-%20SenSongsmp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Lera Chanti ",
                    artist: "Rama Rama Krishna Krishna",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/old/Telugu%202010/28%20-%20Rama%20Rama%20Krishna%20Krishna%20(2010)/Lera%20Chanti%20-%20SenSongsmp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Hello",
                    artist: "Hello",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/hq/2018/Hello%20(2017)/Hello%20(2017)%20-%20128%20Kbps/Hello%20-%20SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Anaganaga Oka Uru ",
                    artist: "Hello",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/hq/2018/Hello%20(2017)/Hello%20(2017)%20-%20128%20Kbps/Anaganaga%20Oka%20Uru%20-%20SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Rangamma Mangamma",
                    artist: "Rangasthalam",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/mp3/2018/Rangasthalam%20(2018)/Rangasthalam%20(2018)/Aa%20Gattununtaava%20-%20SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Miami",
                    artist: "Chal Mohan Ranga",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/mp3/2018/Chal%20Mohan%20Ranga%20(2018)/Chal%20Mohan%20Ranga%20(2018)%20-%20HQ/Miami%20-%20SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Ga Gha Megha",
                    artist: "Chal Mohan Ranga",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/mp3/2018/Chal%20Mohan%20Ranga%20(2018)/Chal%20Mohan%20Ranga%20(2018)%20-%20HQ/Ga%20Gha%20Megha%20-%20SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Pedda Puli",
                    artist: "Chal Mohan Ranga",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/mp3/2018/Chal%20Mohan%20Ranga%20(2018)/Chal%20Mohan%20Ranga%20(2018)%20-%20HQ/Pedda%20Puli%20-%20SenSongsMp3.Co.mp3"
                },

                {
                    id: 108,
                    title: "I Wanna Fly",
                    artist: "Krishnarjuna Yudham",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/mp3/2018/Krishnarjuna%20Yudham%20-%20(2018)/Krishnarjuna%20Yudham%20(2018)/I%20Wanna%20Fly%20-%20SenSongsMp3.Co.mp3"
                },{
                    id: 108,
                    title: "Thaaney Vachhindhanaa",
                    artist: "Krishnarjuna Yudham",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/mp3/2018/Krishnarjuna%20Yudham%20-%20(2018)/Krishnarjuna%20Yudham%20(2018)/Thaaney%20Vachhindhanaa%20-%20SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Ciciliya Ciciliya",
                    artist: "Spyder",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/mp3/Spyder%20(2017)/Ciciliya%20Ciciliya-SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Laddu Gaani Pelli ",
                    artist: "MAD Square",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/mp3/2024/Mad%20Square/Laddu%20Gaani%20Pelli.mp3"
                },
                {
                    id: 108,
                    title: "Premalo",
                    artist: "Court",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/mp3/2025/Premalu/Premalo.mp3"
                },
                {
                    id: 108,
                    title: "Sooseki ",
                    artist: "Pushpa 2",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/mp3/2025/Pushpa%202%20(2024)/Pushpa%202%20(2024)%20-%20HQ/Sooseki.mp3"
                },
                {
                    id: 108,
                    title: " Champakamala",
                    artist: "Kandireega",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/old/Telugu%202011/47%20-%20Kandireega%20(2011)/Champakamala%20-%20SenSongsmp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Nenkudithey",
                    artist: "Kandireega",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/old/Telugu%202011/47%20-%20Kandireega%20(2011)/Nenkudithey%20-%20SenSongsmp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Gentle%20Man",
                    artist: "Kandireega",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/old/Telugu%202011/47%20-%20Kandireega%20(2011)/Gentle%20Man%20-%20SenSongsmp3.Co.mp3"
                },
                {
                    id: 108,
                    title: " Vonivesina Deepavali ",
                    artist: "Pandhem Kodi",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/atoz/2000to2009/P/Pandhem%20Kodi%20(2006)/02%20-%20Vonivesina%20Deepavali%20-%20SenSongsMp3.co.mp3"
                },
                {
                    id: 108,
                    title: "Tu Tu Tu",
                    artist: "Ready",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/atoz/2000to2009/R/Ready%20(2008)/03%20-%20Tu%20Tu%20Tu%20-%20SenSongsMp3.co.mp3"
                },
                {
                    id: 108,
                    title: "Naa%20Pedavulu",
                    artist: "Ready",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/atoz/2000to2009/R/Ready%20(2008)/05%20-%20Naa%20Pedavulu%20-%20SenSongsMp3.co.mp3"
                },
                {
                    id: 108,
                    title: "Om%20Namaste%20Bolo",
                    artist: "Ready",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/atoz/2000to2009/R/Ready%20(2008)/06%20-%20Om%20Namaste%20Bolo%20-%20SenSongsMp3.co.mp3"
                },
                {
                    id: 108,
                    title: "Indie Vibes",
                    artist: "Alternative Rock",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav"
                },
                {
                    id: 108,
                    title: "Yemaindhi Ee Vela",
                    artist: "Aadavari Matalaku Ardhale Verule",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/atoz/2000to2009/A/Aadavari%20Matalaku%20Ardhale%20Verule%20(2007)/01%20-%20Yemaindhi%20Ee%20Vela%20-%20SenSongsMp3.co.mp3"
                },
                {
                    id: 108,
                    title: "Parare Parare",
                    artist: "Stalin",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/atoz/2000to2009/S/Stalin%20(2006)/Parare%20Parare-SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Go Go Goa",
                    artist: "Stalin",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/atoz/2000to2009/S/Stalin%20(2006)/Go%20Go%20Goa-SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Tauba Tauba",
                    artist: "Stalin",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/atoz/2000to2009/S/Stalin%20(2006)/Tauba%20Tauba-SenSongsMp3.Co.mp3"
                },
                
                {
                    id: 108,
                    title: " Good Morning- Remix ",
                    artist: "Shankar Dada Zindabad",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/atoz/2000to2009/S/Shankar%20Dada%20Zindabad%20(2007)/Good%20Morning-%20Remix%20-%20SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Akalesthey",
                    artist: "Shankar Dada Zindabad",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/atoz/2000to2009/S/Shankar%20Dada%20Zindabad%20(2007)/Akalesthey%20-%20SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Jagadeka Veerudu",
                    artist: "Shankar Dada Zindabad",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/atoz/2000to2009/S/Shankar%20Dada%20Zindabad%20(2007)/Jagadeka%20Veerudu%20-%20SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Kailove Chedugudu",
                    artist: "Sakhi",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/atoz/2000to2009/S/Sakhi%20(2000)/07%20-%20Kailove%20Chedugudu%20-%20SenSongsMp3.co.mp3"
                },
                {
                    id: 108,
                    title: "Pachchadanamey",
                    artist: "Sakhi",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/atoz/2000to2009/S/Sakhi%20(2000)/06%20-%20Pachchadanamey%20-%20SenSongsMp3.co.mp3"
                },
                {
                    id: 108,
                    title: "Brathakaali",
                    artist: "Oosaravelli",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/All/Oosaravelli%282011%29/Brathakaali-SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Dandiya India",
                    artist: "Oosaravelli",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/All/Oosaravelli%282011%29/Dandiya%20India-SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Love Ante Caring",
                    artist: "Oosaravelli",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/All/Oosaravelli%282011%29/Love%20Ante%20Caring-SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Nenante Naaku",
                    artist: "Oosaravelli",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/All/Oosaravelli%282011%29/Nenante%20Naaku-SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Niharika",
                    artist: "Oosaravelli",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/All/Oosaravelli%282011%29/Niharika-SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Oosaravelli Theme",
                    artist: "Oosaravelli",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/All/Oosaravelli%282011%29/Oosaravelli%20%28Theme%20Song%29-SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Mumbai",
                    artist: "Businessman",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/All/Bussinessman%282012%29/Mumbai-SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Sir Osthara",
                    artist: "Businessman",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/All/Bussinessman%282012%29/Sir%20Osthara-SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Bad Boys",
                    artist: "Businessman",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/All/Bussinessman%282012%29/Bad%20Boys-SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Pilla Chao",
                    artist: "Businessman",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/All/Bussinessman%282012%29/Pilla%20Chao-SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Chulbuli Chulbuli",
                    artist: "Dookudu",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/All/Dookudu%282011%29/Dethadi%20Dethadi-SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Guruvaram",
                    artist: "Dookudu",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/All/Dookudu%282011%29/Guruvaram-SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Poovai Poovai",
                    artist: "Dookudu",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/All/Dookudu%282011%29/Poovai%20Poovai-SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Nee Dookudu",
                    artist: "Dookudu",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/All/Dookudu%282011%29/Nee%20Dookudu-SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Dethadi Dethadi",
                    artist: "Dookudu",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/All/Dookudu%282011%29/Dethadi%20Dethadi-SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Vaishali Vaishali",
                    artist: "Mirapakay",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/All/Ravi%20Teja/files/Mirapakay%282011%29/Vaishali%20Vaishali-SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Gadi Thalupula",
                    artist: "Mirapakay",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/All/Ravi%20Teja/files/Mirapakay%282011%29/Gadi%20Thalupula-SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Silakaa",
                    artist: "Mirapakay",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/All/Ravi%20Teja/files/Mirapakay%282011%29/Silakaa-SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Dhinaku Dhin",
                    artist: "Mirapakay",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/All/Ravi%20Teja/files/Mirapakay%282011%29/Dhinaku%20Dhin-SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Chirugaley",
                    artist: "Mirapakay",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/All/Ravi%20Teja/files/Mirapakay%282011%29/Chirugaley-SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Pranaamam",
                    artist: "Janatha Garage",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/2016/Janatha%20Garage%20(2016)/Janatha%20Garage%20(2016)/Pranaamam%20%20-%20SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Rock On Bro",
                    artist: "Janatha Garage",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/2016/Janatha%20Garage%20(2016)/Janatha%20Garage%20(2016)/Rock%20On%20Bro%20%20-%20SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Apple Beauty",
                    artist: "Janatha Garage",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/2016/Janatha%20Garage%20(2016)/Janatha%20Garage%20(2016)/Apple%20Beauty%20%20-%20SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Nee Selvadigi",
                    artist: "Janatha Garage",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/2016/Janatha%20Garage%20(2016)/Janatha%20Garage%20(2016)/Nee%20Selavdigi%20%20-%20SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Pakka Local",
                    artist: "Janatha Garage",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://sencloud.online/mp3/Telugu%20Mp3/2016/Janatha%20Garage%20(2016)/Janatha%20Garage%20(2016)/Pakka%20Local%20%20-%20SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "O Vasumathi",
                    artist: "Bharat Anu Nenu",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/mp3/2018/Bharat%20Ane%20Nenu%20(2018)/Bharat%20Ane%20Nenu%20-%20HQ/O%20Vasumathi%20-%20SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Ide Kalala Vunnadhe",
                    artist: "Bharat Anu Nenu",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/mp3/2018/Bharat%20Ane%20Nenu%20(2018)/Bharat%20Ane%20Nenu%20-%20HQ/Ide%20Kalala%20Vunnadhe%20-%20SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Vachaadayyo Saami ",
                    artist: "Bharat Anu Nenu",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/mp3/2018/Bharat%20Ane%20Nenu%20(2018)/Bharat%20Ane%20Nenu%20-%20HQ/Vachaadayyo%20Saami%20-%20SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Choti Choti Baatein",
                    artist: "Maharshi",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/mp3/2019/Maharshi%20-%20(2019)/Maharshi%20(2019)%20-%20HQ/Choti%20Choti%20Baatein%20-%20SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Nuvve Samastham",
                    artist: "Maharshi",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/mp3/2019/Maharshi%20-%20(2019)/Maharshi%20(2019)%20-%20HQ/Nuvve%20Samastham%20-%20SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Padara Padara",
                    artist: "Maharshi",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/mp3/2019/Maharshi%20-%20(2019)/Maharshi%20(2019)%20-%20HQ/Padara%20Padara%20-%20SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Paala Pitta",
                    artist: "Maharshi",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/mp3/2019/Maharshi%20-%20(2019)/Maharshi%20(2019)%20-%20HQ/Paala%20Pitta%20-%20SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Nuvvani Idhi Needani",
                    artist: "Maharshi",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/mp3/2019/Maharshi%20-%20(2019)/Maharshi%20(2019)%20-%20HQ/Nuvvani%20Idhi%20Needani%20-%20SenSongsMp3.Co.mp3"
                },

                {
                    id: 108,
                    title: "Ninnila",
                    artist: "Tholi Prema",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/hq/2018/Tholiprema/Tholi%20Prema%20(2018)%20-%20HQ/Ninnila%20-%20SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Sunona Sunaina",
                    artist: "Tholi Prema",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/hq/2018/Tholiprema/Tholi%20Prema%20(2018)%20-%20HQ/Sunona%20Sunaina%20-%20SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Vinnane Vinnane",
                    artist: "Tholi Prema",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/hq/2018/Tholiprema/Tholi%20Prema%20(2018)%20-%20HQ/Vinnane%20Vinnane%20-%20SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "Tholi Prema",
                    artist: "Tholi Prema",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/hq/2018/Tholiprema/Tholi%20Prema%20(2018)%20-%20HQ/Toliprema%20-%20SenSongsMp3.Co.mp3"
                },
                {
                    id: 108,
                    title: "The Rage of Daaku",
                    artist: "Daaku Maharaaj",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/mp3/2025/Daaku%20Maharaj/Daaku%20Maharaj%20-%20HQ/The%20Rage%20of%20Daaku.mp3"
                },
                {
                    id: 108,
                    title: "Jaragandi",
                    artist: "Game Changer",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/mp3/2024/Game%20Changer/Game%20Changer%20-%20HQ/Jaragandi.mp3"
                },
                {
                    id: 108,
                    title: "Dhop",
                    artist: "Game Changer",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/mp3/2024/Game%20Changer/Game%20Changer%20-%20HQ/Dhop.mp3"
                },
                {
                    id: 108,
                    title: "Amaran",
                    artist: "Amaran",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://mp3teluguwap.net/mp3/2024/Amaran/Amaran%20(2024)/Hey%20Minnale.mp3"
                },
                {
                    id: 108,
                    title: "MAD",
                    artist: "MAD",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: "https://naasongs.com.co/mad-2023-songs-1a.html"
                },
                {
                    id: 108,
                    title: "",
                    artist: "Game Changer",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: ""
                },
                {
                    id: 108,
                    title: "",
                    artist: "Game Changer",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: ""
                },
                {
                    id: 108,
                    title: "",
                    artist: "Game Changer",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: ""
                },
                {
                    id: 108,
                    title: "",
                    artist: "Game Changer",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: ""
                },
                {
                    id: 108,
                    title: "",
                    artist: "Game Changer",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: ""
                },
                {
                    id: 108,
                    title: "",
                    artist: "Game Changer",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: ""
                },
                {
                    id: 108,
                    title: "",
                    artist: "Game Changer",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: ""
                },
                {
                    id: 108,
                    title: "",
                    artist: "Game Changer",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: ""
                },
                {
                    id: 108,
                    title: "",
                    artist: "Game Changer",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: ""
                },
                {
                    id: 108,
                    title: "",
                    artist: "Game Changer",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: ""
                },

                {
                    id: 108,
                    title: "",
                    artist: "Game Changer",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: ""
                },
                {
                    id: 108,
                    title: "",
                    artist: "Game Changer",
                    duration: "4:44",
                    cover: "linear-gradient(45deg, #ff9a9e, #fecfef)",
                    url: ""
                },


                



                
            ]
        };
        
        this.currentSongs = this.playlists['all-songs'];
        this.init();
    }
    
    init() {
        this.renderSongs();
        this.bindEvents();
        this.updatePlayerInfo();
        this.audio.volume = this.volume;
        
        // Set up audio event listeners
        this.audio.addEventListener('loadedmetadata', () => {
            this.updateDuration();
        });
        
        this.audio.addEventListener('timeupdate', () => {
            this.updateProgress();
        });
        
        this.audio.addEventListener('ended', () => {
            this.nextSong();
        });
    }
    
    bindEvents() {
        // Navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const view = e.currentTarget.dataset.view;
                if (view) {
                    this.switchView(view);
                }
            });
        });
        
        // Playlist items
        document.querySelectorAll('.playlist-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const playlistId = e.currentTarget.dataset.playlist;
                if (playlistId && this.playlists[playlistId]) {
                    this.showPlaylist(playlistId);
                }
            });
        });
        
        // Back button
        document.getElementById('backBtn').addEventListener('click', () => {
            this.switchView('home');
        });
        
        // Play/Pause button
        document.getElementById('playPauseBtn').addEventListener('click', () => {
            this.togglePlayPause();
        });
        
        // Previous/Next buttons
        document.getElementById('prevBtn').addEventListener('click', () => {
            this.previousSong();
        });
        
        document.getElementById('nextBtn').addEventListener('click', () => {
            this.nextSong();
        });
        
        // Shuffle button
        document.getElementById('shuffleBtn').addEventListener('click', () => {
            this.toggleShuffle();
        });
        
        // Repeat button
        document.getElementById('repeatBtn').addEventListener('click', () => {
            this.toggleRepeat();
        });
        
        // Volume control
        document.getElementById('volumeSlider').addEventListener('input', (e) => {
            this.setVolume(e.target.value / 100);
        });
        
        document.getElementById('volumeBtn').addEventListener('click', () => {
            this.toggleMute();
        });
        
        // Progress bar
        document.getElementById('progressContainer').addEventListener('click', (e) => {
            this.setProgress(e);
        });
        
        // Like button
        document.getElementById('likeBtn').addEventListener('click', () => {
            this.toggleCurrentSongLike();
        });
        
        // Playlist actions
        document.getElementById('playAllBtn')?.addEventListener('click', () => {
            this.playPlaylist();
        });
        
        document.getElementById('shuffleAllBtn')?.addEventListener('click', () => {
            this.shufflePlaylist();
        });
        
        // Quick pick items
        document.querySelectorAll('.quick-pick-item .play-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.playSong(0);
            });
        });
        
        // Album play buttons
        document.querySelectorAll('.album-play-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.playSong(Math.floor(Math.random() * this.currentSongs.length));
            });
        });
    }
    
    switchView(viewName) {
        // Update navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        
        document.querySelector(`[data-view="${viewName}"]`)?.classList.add('active');
        
        // Update views
        document.querySelectorAll('.view').forEach(view => {
            view.classList.remove('active');
        });
        
        if (viewName === 'home') {
            document.getElementById('homeView').classList.add('active');
            this.currentView = 'home';
            this.currentSongs = this.playlists['all-songs'];
            this.renderSongs();
        }
    }
    
    showPlaylist(playlistId) {
        const playlist = this.playlists[playlistId];
        if (!playlist) return;
        
        this.currentPlaylist = playlistId;
        this.currentSongs = playlist.songs;
        this.currentView = 'playlist';
        
        // Update playlist view
        document.getElementById('playlistTitle').textContent = playlist.name;
        document.getElementById('playlistDescription').textContent = playlist.description;
        document.getElementById('playlistStats').textContent = `${playlist.songs.length} songs, ${this.calculateTotalDuration(playlist.songs)}`;
        
        const coverElement = document.getElementById('playlistCoverLarge');
        coverElement.className = `playlist-cover-large ${playlist.cover}`;
        coverElement.innerHTML = `<i class="${playlist.icon}"></i>`;
        
        // Show playlist view
        document.querySelectorAll('.view').forEach(view => {
            view.classList.remove('active');
        });
        document.getElementById('playlistView').classList.add('active');
        
        this.renderPlaylistSongs();
    }
    
    calculateTotalDuration(songs) {
        let totalSeconds = 0;
        songs.forEach(song => {
            const [minutes, seconds] = song.duration.split(':').map(Number);
            totalSeconds += minutes * 60 + seconds;
        });
        
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        
        if (hours > 0) {
            return `${hours} hr ${minutes} min`;
        }
        return `${minutes} min`;
    }
    
    renderSongs() {
        const songList = document.getElementById('songList');
        if (!songList) return;
        
        songList.innerHTML = '';
        
        this.currentSongs.forEach((song, index) => {
            const songItem = document.createElement('div');
            songItem.className = 'song-item';
            songItem.innerHTML = `
                <div class="song-number">${index + 1}</div>
                <button class="song-play-btn" onclick="musicPlayer.playSong(${index})">
                    <i class="fas fa-play"></i>
                </button>
                <div class="song-info">
                    <div class="song-cover" style="background: ${song.cover}">
                        <i class="fas fa-music"></i>
                    </div>
                    <div class="song-details">
                        <h4>${song.title}</h4>
                        <p>${song.artist}</p>
                    </div>
                </div>
                <div class="song-actions">
                    <button onclick="musicPlayer.toggleLike(${song.id})">
                        <i class="far fa-heart"></i>
                    </button>
                    <button>
                        <i class="fas fa-ellipsis-h"></i>
                    </button>
                </div>
                <div class="song-duration">${song.duration}</div>
            `;
            
            songItem.addEventListener('click', (e) => {
                if (!e.target.closest('button')) {
                    this.playSong(index);
                }
            });
            
            songList.appendChild(songItem);
        });
    }
    
    renderPlaylistSongs() {
        const playlistSongList = document.getElementById('playlistSongList');
        if (!playlistSongList) return;
        
        playlistSongList.innerHTML = '';
        
        this.currentSongs.forEach((song, index) => {
            const songItem = document.createElement('div');
            songItem.className = 'playlist-song-item';
            songItem.innerHTML = `
                <div class="song-number">${index + 1}</div>
                <div class="song-info">
                    <div class="song-cover" style="background: ${song.cover}">
                        <i class="fas fa-music"></i>
                    </div>
                    <div class="song-details">
                        <h4>${song.title}</h4>
                        <p>${song.artist}</p>
                    </div>
                </div>
                <div class="song-album">${song.album}</div>
                <div class="song-date">${song.dateAdded}</div>
                <div class="song-duration">${song.duration}</div>
            `;
            
            songItem.addEventListener('click', () => {
                this.playSong(index);
            });
            
            playlistSongList.appendChild(songItem);
        });
    }
    
    playSong(index) {
        if (index >= 0 && index < this.currentSongs.length) {
            this.currentSongIndex = index;
            const song = this.currentSongs[index];
            
            // Generate audio for demo
            this.audio.src = song.url;
            this.audio.load();
            
            this.updatePlayerInfo();
            this.updateSongHighlight();
            
            this.audio.play().then(() => {
                this.isPlaying = true;
                this.updatePlayButton();
            }).catch(error => {
                console.log('Playback failed:', error);
            });
        }
    }
    
    playPlaylist() {
        if (this.currentSongs.length > 0) {
            this.playSong(0);
        }
    }
    
    shufflePlaylist() {
        this.isShuffled = true;
        this.updateShuffleButton();
        if (this.currentSongs.length > 0) {
            const randomIndex = Math.floor(Math.random() * this.currentSongs.length);
            this.playSong(randomIndex);
        }
    }
    
    togglePlayPause() {
        if (this.isPlaying) {
            this.audio.pause();
            this.isPlaying = false;
        } else {
            this.audio.play().then(() => {
                this.isPlaying = true;
            }).catch(error => {
                console.log('Playback failed:', error);
            });
        }
        this.updatePlayButton();
    }
    
    previousSong() {
        let newIndex = this.currentSongIndex - 1;
        if (newIndex < 0) {
            newIndex = this.currentSongs.length - 1;
        }
        this.playSong(newIndex);
    }
    
    nextSong() {
        let newIndex;
        if (this.isShuffled) {
            newIndex = Math.floor(Math.random() * this.currentSongs.length);
        } else {
            newIndex = this.currentSongIndex + 1;
            if (newIndex >= this.currentSongs.length) {
                if (this.isRepeating) {
                    newIndex = 0;
                } else {
                    this.isPlaying = false;
                    this.updatePlayButton();
                    return;
                }
            }
        }
        this.playSong(newIndex);
    }
    
    toggleShuffle() {
        this.isShuffled = !this.isShuffled;
        this.updateShuffleButton();
    }
    
    updateShuffleButton() {
        const shuffleBtn = document.getElementById('shuffleBtn');
        if (this.isShuffled) {
            shuffleBtn.classList.add('active');
        } else {
            shuffleBtn.classList.remove('active');
        }
    }
    
    toggleRepeat() {
        this.isRepeating = !this.isRepeating;
        this.updateRepeatButton();
    }
    
    updateRepeatButton() {
        const repeatBtn = document.getElementById('repeatBtn');
        if (this.isRepeating) {
            repeatBtn.classList.add('active');
        } else {
            repeatBtn.classList.remove('active');
        }
    }
    
    setVolume(volume) {
        this.volume = volume;
        this.audio.volume = volume;
        
        const volumeBtn = document.getElementById('volumeBtn');
        const volumeIcon = volumeBtn.querySelector('i');
        
        if (volume === 0) {
            volumeIcon.className = 'fas fa-volume-mute';
        } else if (volume < 0.5) {
            volumeIcon.className = 'fas fa-volume-down';
        } else {
            volumeIcon.className = 'fas fa-volume-up';
        }
    }
    
    toggleMute() {
        if (this.audio.volume > 0) {
            this.previousVolume = this.audio.volume;
            this.setVolume(0);
            document.getElementById('volumeSlider').value = 0;
        } else {
            const restoreVolume = this.previousVolume || 0.5;
            this.setVolume(restoreVolume);
            document.getElementById('volumeSlider').value = restoreVolume * 100;
        }
    }
    
    setProgress(e) {
        const progressContainer = e.currentTarget;
        const rect = progressContainer.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        const newTime = percent * this.audio.duration;
        
        if (!isNaN(newTime)) {
            this.audio.currentTime = newTime;
        }
    }
    
    toggleCurrentSongLike() {
        const likeBtn = document.getElementById('likeBtn');
        likeBtn.classList.toggle('liked');
        
        const icon = likeBtn.querySelector('i');
        if (likeBtn.classList.contains('liked')) {
            icon.className = 'fas fa-heart';
        } else {
            icon.className = 'far fa-heart';
        }
    }
    
    updatePlayerInfo() {
        const song = this.currentSongs[this.currentSongIndex];
        if (song) {
            document.getElementById('currentTitle').textContent = song.title;
            document.getElementById('currentArtist').textContent = song.artist;
            
            const coverElement = document.getElementById('currentCover');
            coverElement.style.background = song.cover;
            coverElement.innerHTML = '<i class="fas fa-music"></i>';
        }
    }
    
    updatePlayButton() {
        const playPauseBtn = document.getElementById('playPauseBtn');
        const icon = playPauseBtn.querySelector('i');
        
        if (this.isPlaying) {
            icon.className = 'fas fa-pause';
        } else {
            icon.className = 'fas fa-play';
        }
    }
    
    updateSongHighlight() {
        // Update home view songs
        document.querySelectorAll('#songList .song-item').forEach((item, index) => {
            if (index === this.currentSongIndex) {
                item.classList.add('playing');
            } else {
                item.classList.remove('playing');
            }
        });
        
        // Update playlist view songs
        document.querySelectorAll('#playlistSongList .playlist-song-item').forEach((item, index) => {
            if (index === this.currentSongIndex) {
                item.classList.add('playing');
            } else {
                item.classList.remove('playing');
            }
        });
    }
    
    updateProgress() {
        if (this.audio.duration) {
            const percent = (this.audio.currentTime / this.audio.duration) * 100;
            document.getElementById('progress').style.width = percent + '%';
            document.getElementById('progressHandle').style.left = percent + '%';
            
            document.getElementById('currentTime').textContent = this.formatTime(this.audio.currentTime);
        }
    }
    
    updateDuration() {
        if (this.audio.duration) {
            document.getElementById('duration').textContent = this.formatTime(this.audio.duration);
        }
    }
    
    formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
    
    toggleLike(songId) {
        console.log('Toggled like for song:', songId);
        // Add visual feedback
        const heartIcon = event.target;
        heartIcon.style.transform = 'scale(1.3)';
        heartIcon.style.color = heartIcon.style.color === 'rgb(29, 185, 84)' ? '#b3b3b3' : '#1db954';
        
        setTimeout(() => {
            heartIcon.style.transform = 'scale(1)';
        }, 200);
    }
    
    // Generate a simple tone for demo purposes
    generateTone(frequency, duration) {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const sampleRate = audioContext.sampleRate;
        const numSamples = sampleRate * duration;
        const buffer = audioContext.createBuffer(1, numSamples, sampleRate);
        const channelData = buffer.getChannelData(0);
        
        for (let i = 0; i < numSamples; i++) {
            channelData[i] = Math.sin(2 * Math.PI * frequency * i / sampleRate) * 0.1;
        }
        
        const wav = this.bufferToWave(buffer, numSamples);
        return URL.createObjectURL(wav);
    }
    
    bufferToWave(abuffer, len) {
        const numOfChan = abuffer.numberOfChannels;
        const length = len * numOfChan * 2 + 44;
        const buffer = new ArrayBuffer(length);
        const view = new DataView(buffer);
        const channels = [];
        let sample;
        let offset = 0;
        let pos = 0;
        
        const setUint16 = (data) => {
            view.setUint16(pos, data, true);
            pos += 2;
        };
        
        const setUint32 = (data) => {
            view.setUint32(pos, data, true);
            pos += 4;
        };
        
        setUint32(0x46464952);
        setUint32(length - 8);
        setUint32(0x45564157);
        
        setUint32(0x20746d66);
        setUint32(16);
        setUint16(1);
        setUint16(numOfChan);
        setUint32(abuffer.sampleRate);
        setUint32(abuffer.sampleRate * 2 * numOfChan);
        setUint16(numOfChan * 2);
        setUint16(16);
        
        setUint32(0x61746164);
        setUint32(length - pos - 4);
        
        for (let i = 0; i < abuffer.numberOfChannels; i++) {
            channels.push(abuffer.getChannelData(i));
        }
        
        while (pos < length) {
            for (let i = 0; i < numOfChan; i++) {
                sample = Math.max(-1, Math.min(1, channels[i][offset]));
                sample = (0.5 + sample < 0 ? sample * 32768 : sample * 32767) | 0;
                view.setInt16(pos, sample, true);
                pos += 2;
            }
            offset++;
        }
        
        return new Blob([buffer], { type: 'audio/wav' });
    }
}

// Initialize the music player
let musicPlayer;

document.addEventListener('DOMContentLoaded', () => {
    musicPlayer = new MusicPlayer();
    addInteractiveAnimations();
    addKeyboardShortcuts();
});

function addInteractiveAnimations() {
    // Enhanced hover effects for navigation items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateX(8px)';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateX(0)';
        });
    });
    
    // Enhanced click animations for buttons
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('mousedown', () => {
            button.style.transform = 'scale(0.95)';
        });
        
        button.addEventListener('mouseup', () => {
            button.style.transform = 'scale(1)';
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'scale(1)';
        });
    });
    
    // Floating animation for covers
    document.querySelectorAll('.album-cover, .song-cover, .current-song-cover, .playlist-cover').forEach(cover => {
        cover.addEventListener('mouseenter', () => {
            cover.style.transform = 'scale(1.05) rotate(2deg)';
        });
        
        cover.addEventListener('mouseleave', () => {
            cover.style.transform = 'scale(1) rotate(0deg)';
        });
    });
    
    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax = scrolled * 0.5;
            hero.style.transform = `translateY(${parallax}px)`;
        });
    }
}

function addKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        if (musicPlayer) {
            switch(e.code) {
                case 'Space':
                    e.preventDefault();
                    musicPlayer.togglePlayPause();
                    break;
                case 'ArrowRight':
                    if (e.ctrlKey) {
                        e.preventDefault();
                        musicPlayer.nextSong();
                    }
                    break;
                case 'ArrowLeft':
                    if (e.ctrlKey) {
                        e.preventDefault();
                        musicPlayer.previousSong();
                    }
                    break;
                case 'ArrowUp':
                    if (e.ctrlKey) {
                        e.preventDefault();
                        const currentVolume = musicPlayer.volume;
                        const newVolume = Math.min(1, currentVolume + 0.1);
                        musicPlayer.setVolume(newVolume);
                        document.getElementById('volumeSlider').value = newVolume * 100;
                    }
                    break;
                case 'ArrowDown':
                    if (e.ctrlKey) {
                        e.preventDefault();
                        const currentVolume = musicPlayer.volume;
                        const newVolume = Math.max(0, currentVolume - 0.1);
                        musicPlayer.setVolume(newVolume);
                        document.getElementById('volumeSlider').value = newVolume * 100;
                    }
                    break;
                case 'KeyS':
                    if (e.ctrlKey) {
                        e.preventDefault();
                        musicPlayer.toggleShuffle();
                    }
                    break;
                case 'KeyR':
                    if (e.ctrlKey) {
                        e.preventDefault();
                        musicPlayer.toggleRepeat();
                    }
                    break;
                case 'KeyL':
                    if (e.ctrlKey) {
                        e.preventDefault();
                        musicPlayer.toggleCurrentSongLike();
                    }
                    break;
            }
        }
    });
}

// Add smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Add loading states
function showLoading(element) {
    element.classList.add('loading');
}

function hideLoading(element) {
    element.classList.remove('loading');
}

// Add notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(0, 0, 0, 0.9);
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}