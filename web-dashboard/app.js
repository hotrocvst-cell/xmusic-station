// app.js - Web Dashboard Controller for XMusicStation Playlist Automation v2.0.0
document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // Default configuration
  const DEFAULT_AUTH = {
    username: '',
    password: '',
    autoLogin: false,
    autoPopulate: true
  };

  const DEFAULT_PLAYLISTS = [
  {
    "id": "playlist-soi-dong-remix",
    "name": "⚡ BXH V-Pop Sôi Động & Vui Nhộn",
    "description": "Bảng xếp hạng 100 ca khúc V-Pop tiết tấu rộn ràng, tươi vui, tràn đầy năng lượng tích cực (Sơn Tùng M-TP, Hoàng Thùy Linh, Tăng Duy Tân, MONO, ANH TRAI \"SAY HI\", EM XINH \"SAY HI\", AMEE, Da LAB...). Không nhạc buồn/lofi.",
    "createdAt": "2026-12-14T12:40:17.523Z",
    "version": "2.6.0",
    "songs": [
      {
        "key": "9hVrZ2qY9XqD",
        "title": "Sao Hạng A",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "HIEUTHUHAI",
          "Dương Domic",
          "Song Luân",
          "JSOL",
          "Trần Đăng Dương"
        ],
        "duration": 252,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio270/SaoHangAFeatHieuthuhaiDuongDomicSongLuanJsolTranDangDuong-ANHTRAISAYHI-16206185.mp3?st=4970CUZdb_MO109HFMD71w&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2024/09/13/f/1/0/2/1726246384758_300.jpg"
      },
      {
        "key": "2DHGAbJCbp1b",
        "title": "BẢNH",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Anh Tú Atus",
          "Song Luân",
          "RHYDER",
          "HURRYKNG",
          "CAPTAIN BOY",
          "Quang Trung",
          "Dương Domic",
          "Anh Tú",
          "JSOL",
          "Đỗ Phú Quí",
          "Tage",
          "Phạm Đình Thái Ngân",
          "Phạm Anh Duy",
          "Gemini Hùng Huỳnh",
          "ERIK"
        ],
        "duration": 217,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio243/BangFeatAnhTuAtusSongLuanRhyderHurrykngCaptainQuangTrungDuongDomicAnhTuJsolDoPhuQuiTagePhamDinhThaiNganPhamAnhDuyHungHuynh-ANHTRAISAYHI-15065466.mp3?st=Kxof2sAB-5RkGVjffYIF-g&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2024/06/15/9/3/9/1/1718396273723_300.jpg"
      },
      {
        "key": "jFehIyXrCHMm",
        "title": "CATCH ME IF YOU CAN",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Quang Hùng MasterD",
          "Negav",
          "Công Dương",
          "NICKY"
        ],
        "duration": 256,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio248/CatchMeIfYouCanFeatQuangHungMasterdNegavCongDuongNicky-ANHTRAISAYHI-15285296.mp3?st=AVFqByZvjfYfQMBopJpaiA&e=1794662764&a=0&p=0&r=7ef1ee21196ca56483dcb6374348dce8",
        "image": "https://image-cdn.nct.vn/song/2024/07/05/8/d/1/2/1720195916328_300.jpg"
      },
      {
        "key": "gwkZrcqfbbOI",
        "title": "NGÁO NGƠ",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "HIEUTHUHAI",
          "ERIK",
          "Anh Tú Atus",
          "JSOL",
          "Orange"
        ],
        "duration": 252,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio256/NgaoNgoFeatHieuthuhaiErikAnhTuAtusJsolOrange-ANHTRAISAYHI-15564774.mp3?st=02_Z7bFB_42TQefUfz6m3A&e=1794577136&a=0&p=0&r=7b9cbbb321d78ed7de611debde459459",
        "image": "https://image-cdn.nct.vn/song/2024/08/02/6/5/b/a/1722607585053_300.jpg"
      },
      {
        "key": "ITZdSZPfW2PF",
        "title": "I'M THINKING ABOUT YOU",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "RHYDER",
          "WEAN",
          "Đức Phúc",
          "Gemini Hùng Huỳnh",
          "tlinh"
        ],
        "duration": 278,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio257/IMThinkingAboutYouFeatRhyderWeanDucPhucHungHuynhTlinh-ANHTRAISAYHI-15631775.mp3?st=Ou23s_kpqQBjwcmaT5wmUA&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2024/08/09/b/d/0/0/1723211825063_300.jpg"
      },
      {
        "key": "I27zoLp2Ovzz",
        "title": "KIM PHÚT, KIM GIỜ",
        "artists": [
          "Isaac",
          "Negav",
          "HIEUTHUHAI",
          "HURRYKNG",
          "Pháp Kiều",
          "ANH TRAI \"SAY HI\""
        ],
        "duration": 295,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio260/KimPhutKimGioFeatHurrykngHieuthuhaiNegavPhapKieuIsaac-ANHTRAISAYHI-15840467.mp3?st=oHniIWHJeeYrXRs5yyxBWQ&e=1794577136&a=0&p=0&r=7b9cbbb321d78ed7de611debde459459",
        "image": "https://image-cdn.nct.vn/song/2024/08/23/e/c/3/c/1724421820127_300.jpg"
      },
      {
        "key": "GhjCJqbl700Z",
        "title": "VỖ TAY",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Phương Ly"
        ],
        "duration": 241,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2508/61/bf/b6kzt769ea.mp3?st=oPQJF8VH_aaag1XPdiCL1w&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/08/19/p/8/e/b/1755557818393_300.jpg"
      },
      {
        "key": "9tnlqUId7YsA",
        "title": "ĐÃ XINH LẠI CÒN THÔNG MINH",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Bích Phương",
          "Miu Lê",
          "Phương Ly",
          "Bảo Anh",
          "Orange",
          "Lyly",
          "Hoàng Duyên",
          "Chi Xê",
          "Vũ Thảo My",
          "Ngô Lan Hương",
          "LAMOON",
          "Quỳnh Anh Shyn",
          "Saabirose",
          "Liu Grace",
          "Mỹ Mỹ"
        ],
        "duration": 236,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2506/1b/63/h48wv060p1.mp3?st=gge9MSKOZIh3d9ujfCgAuw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/06/02/e/b/8/e/1748842250540_300.jpg"
      },
      {
        "key": "RkLxj9aLU0FD",
        "title": "DANCIN' MY WAY",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "buitruonglinh",
          "Sơn.K",
          "HYO",
          "Song Luân"
        ],
        "duration": 244,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/35/44/0g63j27s9w.mp3?st=VVZk03H1Sn4Sd5kOslyZWQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/10/6/g/w/v/1783666342729_300.jpg"
      },
      {
        "key": "IfYMlwyQfM6n",
        "title": "tết tình",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Jaysonlei",
          "Sơn.K",
          "DILLAN",
          "Đặng Hồng Hải"
        ],
        "duration": 220,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2608/ff/da/dh081ws7js.mp3?st=iGArZwgKOzFSfoe5sk5EdA&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/08/14/t/8/e/K/1786702328021_300.jpg"
      },
      {
        "key": "9Fd4zVvPMIbf",
        "title": "Em Của Ngày Hôm Qua",
        "artists": [
          "Sơn Tùng M-TP"
        ],
        "duration": 263,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2053/EmCuaNgayHomQua-SonTungMTP-2882720.mp3?st=Tk-kh8cqv0MIogKbIRZFJg&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2024/03/15/4/c/b/d/1710499255450_300.jpg"
      },
      {
        "key": "r2uSBXI8j8ms",
        "title": "Nắng Ấm Ngang Qua",
        "artists": [
          "Sơn Tùng M-TP"
        ],
        "duration": 195,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NCTSong/2304/56/2d/tarfef3leg.mp3?st=SpYTpXMiXb0_Xc1EKlIH5w&e=1794577135&a=0&p=0&r=576f595de6ebaed3e188c8beed1149c0",
        "image": "https://image-cdn.nct.vn/song/2024/03/15/4/c/b/d/1710496894576_300.jpg"
      },
      {
        "key": "Qtd3XdEr5XtP",
        "title": "Chúng Ta Không Thuộc Về Nhau",
        "artists": [
          "Sơn Tùng M-TP"
        ],
        "duration": 233,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui925/ChungTaKhongThuocVeNhau-SonTungMTP-4528181.mp3?st=WV2xEyjdlt7uhWP01vMFIg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2024/03/15/4/c/b/d/1710499889373_300.jpg"
      },
      {
        "key": "1uWWUf6ZAHC4",
        "title": "Gác Lại Âu Lo",
        "artists": [
          "Da LAB",
          "Miu Lê"
        ],
        "duration": 282,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui1001/GacLaiAuLo-DaLABMiuLe-6360815.mp3?st=bMTT8os80v2_TGWf2JXGBw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2020/07/24/f/6/5/1/1595564868985_300.jpg"
      },
      {
        "key": "X17IY2MnscG3",
        "title": "Thức Giấc (Pema. Remix)",
        "artists": [
          "Da LAB",
          "PEMA"
        ],
        "duration": 285,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui1024/ThucGiacPemaRemix-DaLABPEMA-7120868.mp3?st=uEv58GvnWEwoZh_Hb4fK2A&e=1794662763&a=0&p=0&r=65e39d1b5994d674c625f06f3c1fed08",
        "image": "https://image-cdn.nct.vn/song/2021/11/22/3/0/c/0/1637550252373_300.jpg"
      },
      {
        "key": "Ii4K3VuEDX13",
        "title": "Tự Nhiên Cái Tết",
        "artists": [
          "Bùi Công Nam"
        ],
        "duration": 188,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2034/TuNhienCaiTet-BuiCongNam-8504644.mp3?st=cUf9HKUtZ_eir-VEjsiEZw&e=1794662800&a=0&p=0&r=e6ee2f3fd560ba7185e7ea683da4b919",
        "image": "https://image-cdn.nct.vn/song/2023/01/04/f/d/2/6/1672835892627_300.jpg"
      },
      {
        "key": "tZRixwuv75MV",
        "title": "Cầu Hôn (Happy Version)",
        "artists": [
          "Văn Mai Hương"
        ],
        "duration": 244,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui1010/CauHonHappyVersion-VanMaiHuong-6927334.mp3?st=VlZdN2UVpGtbRTXJGZlDAw&e=1794577143&a=0&p=0&r=07c728d1fbc10979898289c700d8d53c",
        "image": "https://image-cdn.nct.vn/song/2021/01/22/9/f/2/1/1611280551489_300.jpg"
      },
      {
        "key": "E2izzWhGMenY",
        "title": "Tôi Thương Ba (Original Soundtrack From \"Con Nhót Mót Chồng\")",
        "artists": [
          "Văn Mai Hương",
          "Hồ Trung Dũng"
        ],
        "duration": 356,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2038/ToiThuongBaOriginalSoundtrackFromConNhotMotChong-VanMaiHuongHoTrungDung-9356964.mp3?st=KbqxpTeupfJ4fdtdDenL8g&e=1794577143&a=0&p=0&r=07c728d1fbc10979898289c700d8d53c",
        "image": "https://image-cdn.nct.vn/song/2023/04/24/7/a/f/6/1682319459521_300.jpg"
      },
      {
        "key": "jxeJLi2bohv6",
        "title": "Thời Thanh Xuân (Theme Song From \"Nghỉ Hè Sợ Nghỉ Hưu\")",
        "artists": [
          "NSƯT Cao Minh",
          "Gin Tuấn Kiệt",
          "Chí Tâm",
          "17 PRODUCTION"
        ],
        "duration": 295,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2609/c8/01/ixokhrrcfd.mp3?st=6R44IvtU5CZL_y0DgXhJrA&e=1794662790&a=0&p=0&r=3c064ea3ecd84940df67cff8b757e746",
        "image": "https://image-cdn.nct.vn/song/2026/09/03/d/6/c/3/1788407089327_300.jpg"
      },
      {
        "key": "cnOYrRTVw5xV",
        "title": "một người như thế",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "WEAN",
          "Pháp Kiều",
          "CoolKid",
          "HURRYKNG"
        ],
        "duration": 274,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2608/be/66/hjs588w69u.mp3?st=Veo84k9qbirBythJ4Wxyzg&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/08/14/t/8/e/K/1786702328021_300.jpg"
      },
      {
        "key": "1a45uWg71oJ3",
        "title": "người trên dây",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Dương Domic",
          "Thể Thiên",
          "VƯƠNG BÌNH",
          "JSOL"
        ],
        "duration": 215,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2608/0f/fc/htnirw8tsr.mp3?st=tkiIQfoez_PILRXhzUdGFA&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/08/14/t/8/e/K/1786702328021_300.jpg"
      },
      {
        "key": "9A9stEtxttHb",
        "title": "happy! (outro)",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Dương Domic"
        ],
        "duration": 110,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2608/50/f7/z2m4l1cxse.mp3?st=55sxyD4klKlYuCKMOF463w&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/08/14/t/8/e/K/1786702328021_300.jpg"
      },
      {
        "key": "8elgx6gQAz7U",
        "title": "RUN TO YOU (feat. Ali Hoàng Dương, Song Luân, IVAN & KIMLONG)",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Ali Hoàng Dương",
          "Song Luân",
          "IVAN",
          "KIMLONG"
        ],
        "duration": 275,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2608/61/3e/qpecy9d930.mp3?st=p1YWVRC7yG2OksDPownWcA&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/08/07/B/9/p/M/1786092367635_300.jpg"
      },
      {
        "key": "angpyBCuxkfu",
        "title": "MRT (feat. Xuân Định K.Y, buitruonglinh, CAPTAIN BOY & HYO)",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Xuân Định K.Y",
          "buitruonglinh",
          "CAPTAIN BOY",
          "HYO"
        ],
        "duration": 331,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2608/27/2b/lrt1fwvb5z.mp3?st=2zSeobVsVrgp3tOiCmg1Ng&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/08/07/B/9/p/M/1786092367635_300.jpg"
      },
      {
        "key": "g7NJxyCLLTR6",
        "title": "SECRET (feat. Quang Hùng MasterD, CODYNAMVO, CONGB & Wren Evans)",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Quang Hùng MasterD",
          "CODYNAMVO",
          "CONGB",
          "Wren Evans"
        ],
        "duration": 280,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2608/e7/bf/z92i5eyt1b.mp3?st=spKKjBmZw2wp_vTzBF6kfA&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/08/07/B/9/p/M/1786092367635_300.jpg"
      },
      {
        "key": "WBksxom1P0Lm",
        "title": "MỘNG DUYÊN",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Quang Hùng MasterD",
          "Song Luân",
          "JSOL",
          "Sơn.K",
          "Emil Vergo"
        ],
        "duration": 288,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/3b/5c/8v33u0o6x3.mp3?st=aGWvpL7FHamXF0aZ4pjymQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/24/V/2/2/4/1784877877927_300.jpg"
      },
      {
        "key": "cOztSq7WhQmT",
        "title": "MẤT LA BÀN",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Pháp Kiều",
          "Thể Thiên",
          "Đặng Hồng Hải",
          "VƯƠNG BÌNH",
          "TorySax"
        ],
        "duration": 244,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/34/77/kcw3xondxp.mp3?st=z5dL4mGc4LOVXXVbp1LK_g&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/24/V/2/2/4/1784877877927_300.jpg"
      },
      {
        "key": "tvDTOCZAUcvb",
        "title": "CÓ GÌ ĐÂU MÀ CAY",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "CAPTAIN BOY",
          "CoolKid",
          "IVAN",
          "Xuân Định K.Y",
          "leonsash"
        ],
        "duration": 288,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/6f/12/smvquq0n4q.mp3?st=XSt7V9eDKhXV_gwvdJMHug&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/24/V/2/2/4/1784877877927_300.jpg"
      },
      {
        "key": "OMuofaJl8iL4",
        "title": "THẾ GIỚI CỦA ANH",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Dương Domic",
          "WEAN",
          "CONGB",
          "buitruonglinh",
          "Van Toan"
        ],
        "duration": 257,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/b2/82/voy1ne1jjl.mp3?st=AiYq5zKi_k53xWozON0FqQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/24/V/2/2/4/1784877877927_300.jpg"
      },
      {
        "key": "hcIGyvMliDh9",
        "title": "GENTLEMAN",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "KIMLONG",
          "HURRYKNG",
          "Jaysonlei",
          "DILLAN",
          "Kobe Thuy Trio",
          "Pierre Renaud",
          "Misha Krasnopolsky"
        ],
        "duration": 262,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/5d/c8/jqmgnktdb9.mp3?st=BNeXZgyWLH0Sj7aS2cJxMw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/24/V/2/2/4/1784877877927_300.jpg"
      },
      {
        "key": "BJTvntvVXtBw",
        "title": "Trôi Theo Con Nước",
        "artists": [
          "Hồ Văn Cường",
          "Nguyễn Minh Cường"
        ],
        "duration": 234,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/ce/fa/ujvrv04wgv.mp3?st=kmWPwQ3KQPPLrrZ25uWttg&e=1794662789&a=0&p=0&r=5f3d198043329a10ac014084b953bb9d",
        "image": "https://image-cdn.nct.vn/song/2026/07/16/e/e/c/a/1784188046739_300.jpg"
      },
      {
        "key": "UIBqzd5tkX3M",
        "title": "TINHTA",
        "artists": [
          "Minh Huy",
          "Hành Or",
          "Hổ"
        ],
        "duration": 188,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/bc/ad/p1r3fhdbnn.mp3?st=zRxHcRcBQkV_UfU160acxg&e=1794662791&a=0&p=0&r=1c6555a12eeb6a0e7fa07a434076e35c",
        "image": "https://image-cdn.nct.vn/song/2026/07/17/7/5/1/7/1784260408371_300.jpg"
      },
      {
        "key": "XVytLuB4Xs2D",
        "title": "Đến Đây Thôi",
        "artists": [
          "Xuân Nghi"
        ],
        "duration": 170,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/3a/11/z2qrw45fjt.mp3?st=HxmBt6pi5VtaJdt5njcyMg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/13/e/f/c/c/1783926935987_300.jpg"
      },
      {
        "key": "qiOTLNBzzLmd",
        "title": "Đợi Bàn",
        "artists": [
          "Xuân Nghi",
          "Phạm Quỳnh Anh",
          "Ngọc Thanh Tâm",
          "Kiều Anh",
          "Hoàng Yến Chibi"
        ],
        "duration": 198,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/56/e8/wc9d5d9z3d.mp3?st=rQUJfu9U3mTnsjtYVE_How&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/13/e/f/c/c/1783926951399_300.jpg"
      },
      {
        "key": "q4bHsqfsR8bp",
        "title": "50 CUỘC GỌI NHỠ",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "CoolKid",
          "Quang Hùng MasterD",
          "Jaysonlei",
          "CODYNAMVO"
        ],
        "duration": 240,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/8b/6e/ts3nsuthi9.mp3?st=GlDBabJySo60TIFZAQamLw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/10/6/g/w/v/1783666342729_300.jpg"
      },
      {
        "key": "K5sM5HjDRSGk",
        "title": "IDNAT (IM ĐỢI NGƯỜI ANH THƯƠNG)",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Wren Evans",
          "IVAN",
          "CAPTAIN BOY",
          "Thể Thiên"
        ],
        "duration": 239,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/ce/3a/9pr3er43fk.mp3?st=Bx8YihX9FFeLLZNITVlcNQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/10/6/g/w/v/1783666342729_300.jpg"
      },
      {
        "key": "N4mj3v5s9vg0",
        "title": "XOAY VÒNG",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "HURRYKNG",
          "CONGB",
          "JSOL",
          "VƯƠNG BÌNH",
          "KADO (Việt Nam)",
          "Reeze",
          "Hoa Xuân Đức"
        ],
        "duration": 205,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/e8/1a/5nymfjts9z.mp3?st=ejwpt4wGErIUHkyG-JjIOg&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/10/6/g/w/v/1783666342729_300.jpg"
      },
      {
        "key": "8midsCPVi5RD",
        "title": "BAD NIGHT",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Dương Domic",
          "Pháp Kiều",
          "Đặng Hồng Hải",
          "Ali Hoàng Dương"
        ],
        "duration": 233,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/e4/b7/h8l93x8mtn.mp3?st=r7_KCT7MQrIktMzmiQjViA&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/10/6/g/w/v/1783666342729_300.jpg"
      },
      {
        "key": "9JZCXfCOfx5c",
        "title": "I'm Not OK",
        "artists": [
          "Xuân Nghi",
          "CHARLES."
        ],
        "duration": 202,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/2a/37/u3sphyexaj.mp3?st=WLmko1rVf6x0oxl9NbYXDg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/09/2/b/3/d/1783570767132_300.jpg"
      },
      {
        "key": "VtFikTfhGn51",
        "title": "TOGETHER WE SHINE",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Dương Domic",
          "Pháp Kiều",
          "JSOL",
          "buitruonglinh",
          "Sơn.K",
          "CONGB",
          "VƯƠNG BÌNH",
          "Đặng Hồng Hải",
          "IVAN",
          "HURRYKNG",
          "Song Luân",
          "CODYNAMVO",
          "CoolKid",
          "Jaysonlei",
          "HYO",
          "Thể Thiên",
          "Wren Evans",
          "KIMLONG",
          "CAPTAIN BOY",
          "WEAN",
          "Xuân Định K.Y",
          "Quang Hùng MasterD",
          "DILLAN",
          "Ali Hoàng Dương"
        ],
        "duration": 316,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/ed/14/o66j2p71a9.mp3?st=J9yhVRCcr4HCSLyHXwhchQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/06/h/8/e/9/1783310563751_300.jpg"
      },
      {
        "key": "Z0nggETbKCn5",
        "title": "Rơi Vào Tình Yêu",
        "artists": [
          "Anh Trai Vượt Ngàn Chông Gai",
          "Thái Lê Minh Hiếu"
        ],
        "duration": 152,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/17/5c/mmfzov2h5k.mp3?st=sa9DvbNfkkvvCPQ2fSGnnQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/03/I/P/r/Z/1783055620241_300.jpg"
      },
      {
        "key": "lgynBDS55GM1",
        "title": "Ngay Và Luôn",
        "artists": [
          "UPRIZE"
        ],
        "duration": 167,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/09/bd/pj8zi54i8n.mp3?st=U4SbweWqYlonBoHpBdG9sQ&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/02/6/5/Q/e/1782963455858_300.jpg"
      },
      {
        "key": "fobqBN5fB9kU",
        "title": "Decision",
        "artists": [
          "Xuân Nghi"
        ],
        "duration": 224,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2606/12/36/ot7ygz5feo.mp3?st=2QEhklvwxetu0GbQ1n3u-w&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/06/26/c/4/1/7/1782457634138_300.jpg"
      },
      {
        "key": "oUgomAo3Hons",
        "title": "Rắc Rối",
        "artists": [
          "Anh Trai Vượt Ngàn Chông Gai",
          "Hồ Đông Quan"
        ],
        "duration": 144,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/dc/78/iho2uv28ks.mp3?st=fVLuq4HRsl_e3dpabRvmQA&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/06/r/k/0/J/1783310063643_300.jpg"
      },
      {
        "key": "FIKoWdW3weZ8",
        "title": "UMBALA",
        "artists": [
          "UPRIZE"
        ],
        "duration": 210,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/56/6d/tkib15rfrl.mp3?st=andKKe4XbiGJW2TCY9GHtw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/06/26/c/v/q/D/1782409127876_300.jpg"
      },
      {
        "key": "RYmXZWIClYO9",
        "title": "crazy, stupid, love",
        "artists": [
          "UPRIZE"
        ],
        "duration": 173,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/21/fd/ifmra0gv7w.mp3?st=ICCuaf0lCL8PHghNf-R7-w&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/06/26/c/v/q/D/1782409127876_300.jpg"
      },
      {
        "key": "Wrm63MgYSMY6",
        "title": "EXposure",
        "artists": [
          "UPRIZE"
        ],
        "duration": 185,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/60/2c/fx28i9cah9.mp3?st=vA30tLUJBUE8OSkzSAXsdg&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/06/26/c/v/q/D/1782409127876_300.jpg"
      },
      {
        "key": "hi6DYIJslIVH",
        "title": "Hỏa Tâm",
        "artists": [
          "Anh Trai Vượt Ngàn Chông Gai",
          "34 Anh Tài"
        ],
        "duration": 263,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2606/02/85/twryp4ekz8.mp3?st=9fFjhK8ifQnc0kzJXWj2WA&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/06/24/1/e/I/E/1782278610880_300.jpg"
      },
      {
        "key": "7gAn7xZQfMmT",
        "title": "Hồi Kết",
        "artists": [
          "Dương Edward",
          "Nguyễn Minh Cường"
        ],
        "duration": 294,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/HoiKet-DuongEdwardNguyenMinhCuong-41917360.mp3?st=vxFUSFg4Bd3IQmDKO6omQA&e=1794662791&a=0&p=0&r=1c6555a12eeb6a0e7fa07a434076e35c",
        "image": "https://image-cdn.nct.vn/song/2026/05/27/c/2/2/4/1779879588846_300.jpg"
      },
      {
        "key": "xzXoofihHnAm",
        "title": "Mười Hai Mùa Nhớ",
        "artists": [
          "Lê Hiếu",
          "Nguyễn Minh Cường"
        ],
        "duration": 273,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/MuoiHaiMuaNho-LeHieuNguyenMinhCuong-41880130.mp3?st=2Zac18qsHnzshFLF9g_NAQ&e=1794662784&a=0&p=0&r=83f8b403f84d603f28bb0ae65c8615ff",
        "image": "https://image-cdn.nct.vn/song/2026/05/25/2/5/c/f/1779703776828_300.jpg"
      },
      {
        "key": "lC3cNjfofwFh",
        "title": "Cho Đến Bao Giờ",
        "artists": [
          "Quang Trung",
          "Nguyễn Minh Cường"
        ],
        "duration": 243,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/ChoDenBaoGio-QuangTrungNguyenMinhCuong-41802833.mp3?st=LQzlXaIFZEY7yZJvkehStA&e=1794577137&a=0&p=0&r=a41d39994dac3234002e29a1115b89f0",
        "image": "https://image-cdn.nct.vn/song/2026/05/19/1/4/9/6/1779182854364_300.jpg"
      },
      {
        "key": "ivE0J2fleWFM",
        "title": "chính là cảm giác này",
        "artists": [
          "UPRIZE"
        ],
        "duration": 217,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/fb/3f/0uai2uay17.mp3?st=ZpZ5VwT73h_-BGnUPArjjw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/05/15/G/w/5/z/1778841786575_300.jpg"
      },
      {
        "key": "flvOMO831yxP",
        "title": "Màn Sương",
        "artists": [
          "Hoài Lâm",
          "Nguyễn Minh Cường"
        ],
        "duration": 262,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/ManSuong-HoaiLamNguyenMinhCuong-41699972.mp3?st=reyPaB4zKpOZiwl1jXQw3A&e=1794662791&a=0&p=0&r=1c6555a12eeb6a0e7fa07a434076e35c",
        "image": "https://image-cdn.nct.vn/song/2026/05/12/7/3/d/6/1778521131779_300.jpg"
      },
      {
        "key": "bepau1FK73Oq",
        "title": "Ta Về Đun Nước Pha Trà",
        "artists": [
          "Đỗ Minh Quân"
        ],
        "duration": 206,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/TaVeDunNuocPhaTra-DoMinhQuan-41750976.mp3?st=hQCMw4b8HrwOXrsDQcOt6w&e=1794662788&a=0&p=0&r=11c57dea097289c5ea5a055c7ee45022",
        "image": "https://image-cdn.nct.vn/song/2026/05/15/1/6/8/b/1778825360661_300.jpg"
      },
      {
        "key": "bRua0fa16DZ6",
        "title": "Biển Không Giữ Được Mặt Trời",
        "artists": [
          "Nguyên Hà",
          "Nguyễn Minh Cường"
        ],
        "duration": 234,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/BienKhongGiuDuocMatTroi-NguyenHaNguyenMinhCuong-41638759.mp3?st=OaGmV0VXHEX4Jt7PrsfgYQ&e=1794662791&a=0&p=0&r=1c6555a12eeb6a0e7fa07a434076e35c",
        "image": "https://image-cdn.nct.vn/song/2026/05/06/4/3/3/8/1778060831692_300.jpg"
      },
      {
        "key": "Y0McPjTTJYdQ",
        "title": "có lẽ",
        "artists": [
          "SWAN",
          "Minh Tốc & Lam"
        ],
        "duration": 208,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2604/da/cb/jkidd4cu4o.mp3?st=PYWj3tYrYFdFmlolcYJ1Ww&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/04/22/H/k/R/9/1776849875552_300.jpg"
      },
      {
        "key": "mnvXbycsu5O9",
        "title": "CÁCH YÊU ĐÚNG ĐIỆU (PHIÊN BẢN ATSH) [Day 9 Version]",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Song Luân",
          "Gin Tuấn Kiệt",
          "Hải Đăng Doo",
          "NICKY",
          "Vũ Thịnh"
        ],
        "duration": 222,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2604/0c/7b/i4esmwd5bs.mp3?st=jgaR8mfqHJGMPv0fjTol8Q&e=1794577137&a=0&p=0&r=6e33b92896ab3191d9175465972f8ce6",
        "image": "https://image-cdn.nct.vn/song/2026/04/19/B/X/0/u/1776532587893_300.jpg"
      },
      {
        "key": "Ps54CzS1NJt9",
        "title": "Tay Trắng",
        "artists": [
          "Minh Huy",
          "Hổ"
        ],
        "duration": 179,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/TayTrang-MinhHuy-41380426.mp3?st=JkDwOif44FMkK-vl-kEOWw&e=1794577144&a=0&p=0&r=155371077a83c7b2327d92589cd0fbc6",
        "image": "https://image-cdn.nct.vn/song/2026/04/13/0/8/f/2/1776071397926_300.jpg"
      },
      {
        "key": "nDmQ9wPk4jYK",
        "title": "Ngày Đẹp Trời Mà Em Không Tới",
        "artists": [
          "Hồ Đông Quan"
        ],
        "duration": 204,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2603/48/1d/h6el36x39a.mp3?st=HcH1XYUhyeYPJYBG8akcGg&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/04/07/U/X/a/y/1775570140795_300.jpg"
      },
      {
        "key": "mErSry4zLTp5",
        "title": "Girl Phố",
        "artists": [
          "Quỳnh Anh Shyn"
        ],
        "duration": 180,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/GirlPho-QuynhAnhShyn-41187002.mp3?st=XMDqcxlcrAtoF4scdGVHNg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/03/26/3/5/0/1/1774540795067_300.jpg"
      },
      {
        "key": "KdSEcV3YJ9lp",
        "title": "Bfriend (bé iu của anh)",
        "artists": [
          "Hằng ssi",
          "Aries tis"
        ],
        "duration": 173,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/BfriendbeIuCuaAnh-HangssiAriestis-41056028.mp3?st=CaM_B7bav5Cr8YFGjrxXxA&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/03/16/7/c/1/b/1773647940796_300.jpg"
      },
      {
        "key": "1eIkIbj0oyze",
        "title": "có lẽ",
        "artists": [
          "SWAN"
        ],
        "duration": 208,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2605/e5/00/tn23xlw3c0.mp3?st=6sqAtT67qKeNqU0TUpJghQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/03/13/J/q/A/s/1773372891401_300.jpg"
      },
      {
        "key": "WPYW2FolcVng",
        "title": "Đến Giờ Cơm",
        "artists": [
          "Minh Cà Ri",
          "PiaLinh"
        ],
        "duration": 236,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/DenGioCom-MinhCaRiPiaLinh-40977858.mp3?st=3SDx0S79LD0wPtlkkK4_dA&e=1794577137&a=0&p=0&r=a41d39994dac3234002e29a1115b89f0",
        "image": "https://image-cdn.nct.vn/song/2026/03/09/6/a/4/4/1773054710057_300.jpg"
      },
      {
        "key": "KCnyEPRfYOwh",
        "title": "Trăng Sáng Soi",
        "artists": [
          "Minh Cà Ri",
          "PiaLinh"
        ],
        "duration": 255,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/TrangSangSoi-MinhCaRiPiaLinh-40977915.mp3?st=IJl2GtYDY7SILiA-ap3GQg&e=1794577140&a=0&p=0&r=59e3d6c260cc80a14f91ee87290af93b",
        "image": "https://image-cdn.nct.vn/song/2026/03/09/6/a/4/4/1773054839327_300.jpg"
      },
      {
        "key": "LEy3vYptGKmC",
        "title": "Có Một Chữ 'Thương'",
        "artists": [
          "Minh Cà Ri",
          "Lâm Phúc",
          "Tú Phương"
        ],
        "duration": 279,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/CoMotChuThuong-MinhCaRiLamPhucTuPhuong-40977890.mp3?st=m5rWdzPA_lxPY9tRpoxveg&e=1794577140&a=0&p=0&r=59e3d6c260cc80a14f91ee87290af93b",
        "image": "https://image-cdn.nct.vn/song/2026/03/09/6/a/4/4/1773054775932_300.jpg"
      },
      {
        "key": "y0XtKvMKrz55",
        "title": "Hà Nội Và Em",
        "artists": [
          "Minh Cà Ri",
          "Lâm Phúc"
        ],
        "duration": 319,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/HaNoiVaEm-MinhCaRiLamPhuc-40977832.mp3?st=DtSSZGjXV6GFJ9qrEwMYIg&e=1794577140&a=0&p=0&r=59e3d6c260cc80a14f91ee87290af93b",
        "image": "https://image-cdn.nct.vn/song/2026/03/09/6/a/4/4/1773054645722_300.jpg"
      },
      {
        "key": "fGVM1Iwnp0jm",
        "title": "Khúc Valse Hoàng Hôn",
        "artists": [
          "Minh Cà Ri",
          "PiaLinh",
          "Lâm Phúc"
        ],
        "duration": 374,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/KhucValseHoangHon-MinhCaRiPiaLinhLamPhuc-40977778.mp3?st=vHNp60m-AiQcy4xzr1zUXQ&e=1794577140&a=0&p=0&r=59e3d6c260cc80a14f91ee87290af93b",
        "image": "https://image-cdn.nct.vn/song/2026/03/09/6/a/4/4/1773054558005_300.jpg"
      },
      {
        "key": "thxlA2zgplm2",
        "title": "Rằng Ta Có Bao Lâu Để Yêu",
        "artists": [
          "Minh Cà Ri",
          "Tú Phương",
          "PiaLinh"
        ],
        "duration": 267,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/RangTaCoBaoLauDeYeu-MinhCaRiTuPhuongPiaLinh-40977723.mp3?st=3AvLceV72Aj9zjYDE795HA&e=1794577140&a=0&p=0&r=59e3d6c260cc80a14f91ee87290af93b",
        "image": "https://image-cdn.nct.vn/song/2026/03/09/6/a/4/4/1773054463040_300.jpg"
      },
      {
        "key": "smAazNkhVMZ1",
        "title": "Tuổi Hồng Ơi (SGK Âm nhạc 5)",
        "artists": [
          "Minh Cà Ri",
          "Ngọc Khánh Chi"
        ],
        "duration": 188,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/TuoiHongOiSGKAmNhac5-MinhCaRiNgocKhanhChi-40977682.mp3?st=OuaiUhFNoUmyRcbZkkO56g&e=1794577140&a=0&p=0&r=59e3d6c260cc80a14f91ee87290af93b",
        "image": "https://image-cdn.nct.vn/song/2026/03/09/6/a/4/4/1773054384146_300.jpg"
      },
      {
        "key": "vj7exVDqzwnF",
        "title": "Bước Chân Của Em",
        "artists": [
          "Minh Cà Ri",
          "Ngọc Khánh Chi"
        ],
        "duration": 126,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/BuocChanCuaEm-MinhCaRiNgocKhanhChi-40977672.mp3?st=-NhdWF47C6qECxZwLkmFtA&e=1794577140&a=0&p=0&r=59e3d6c260cc80a14f91ee87290af93b",
        "image": "https://image-cdn.nct.vn/song/2026/03/09/6/a/4/4/1773054319659_300.jpg"
      },
      {
        "key": "tZ5s8cyaOLxg",
        "title": "Câu Trả Lời Thỏa Đáng",
        "artists": [
          "Sáo",
          "Minh Tốc & Lam"
        ],
        "duration": 239,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/CauTraLoiThoaDang-SaoMinhTocLam-40993701.mp3?st=tcx3f2j_sRythLA0iAJsHA&e=1794662791&a=0&p=0&r=1c6555a12eeb6a0e7fa07a434076e35c",
        "image": "https://image-cdn.nct.vn/song/2026/03/10/b/0/c/d/1773139950490_300.jpg"
      },
      {
        "key": "Z64ZfrCjszUF",
        "title": "Ta có nhau rồi",
        "artists": [
          "VDT",
          "Bảo Hân"
        ],
        "duration": 220,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/TaCoNhauRoi-VDTBaoHan-40974762.mp3?st=RcPEP1dqbjdyMEwVnK9n4Q&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/03/09/6/a/4/4/1773044653248_300.jpg"
      },
      {
        "key": "KxHyeSpQsBrJ",
        "title": "Mùa Hè Ấm Áp",
        "artists": [
          "Sáo"
        ],
        "duration": 267,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/MuaHeAmAp-Sao-40904101.mp3?st=CppD1w6hZgDI2moXkYLB1w&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/03/03/9/4/b/9/1772529730971_300.jpg"
      },
      {
        "key": "jTS7xUvrqAX6",
        "title": "THUNDER",
        "artists": [
          "UPRIZE"
        ],
        "duration": 205,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2602/31/c9/weiz7dlive.mp3?st=rJnkXwzZtpejGR6qw_AG7Q&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/02/27/P/F/S/F/1772187508325_300.jpg"
      },
      {
        "key": "VLAGE4PTnXZa",
        "title": "SI EM",
        "artists": [
          "Thanh Tú"
        ],
        "duration": 201,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/SIEM-ThanhTu-40641923.mp3?st=euQf-7vzC0iqTojyJPhO5A&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/02/10/6/a/c/6/1770715705598_300.jpg"
      },
      {
        "key": "VaqFshQtak7G",
        "title": "The Memory Of Summer Night",
        "artists": [
          "JCee",
          "Helen"
        ],
        "duration": 204,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/TheMemoryOfSummerNight-JCeeVietNamHelentre-40624063.mp3?st=DVJK4JXyO8rMOYaGL_bxSw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/02/09/f/f/5/7/1770628310809_300.jpg"
      },
      {
        "key": "08DKRPTs9jKX",
        "title": "Giá Lúc Đó",
        "artists": [
          "Kiên Doãn"
        ],
        "duration": 133,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/GiaLucDo-KienDoan-40460779.mp3?st=yM-Y9l8_0U8zXoFNbLyx4A&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/01/29/6/f/c/f/1769683923973_300.jpg"
      },
      {
        "key": "Oe6uuDkWiBy6",
        "title": "Chỉ Là Cho Vui Mồm",
        "artists": [
          "Trungg I.U",
          "boum"
        ],
        "duration": 169,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/ChiLaChoVuiMom-TrunggIUboum-40451996.mp3?st=FUEOpdS4BNFiP82N0sSJyQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/01/29/6/f/c/f/1769659991189_300.jpg"
      },
      {
        "key": "gIJyaTpn1Nnm",
        "title": "TEMPLE",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "BEX",
          "WONBI",
          "PN",
          "O.D",
          "Lâm Anh",
          "Thái Lê Minh Hiếu",
          "LEON",
          "DYLAN"
        ],
        "duration": 213,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2601/55/10/uxc9n8qrna.mp3?st=aasWoZHnMSYolHJVhQimhw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/01/09/F/c/l/u/1767962670495_300.jpg"
      },
      {
        "key": "oKzPuAEgTz1h",
        "title": "Yêu Đi",
        "artists": [
          "Mabel",
          "ICY RIX"
        ],
        "duration": 147,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/YeuDi-MabelVietNamICYRIX-40062608.mp3?st=2icpt_0SeYuQ68N63PV9Rg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/01/09/7/1/7/6/1767948355542_300.jpg"
      },
      {
        "key": "zsouw4byMWGx",
        "title": "Đan Vào Nhau Một Lát",
        "artists": [
          "(S)TRONG"
        ],
        "duration": 155,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/DanVaoNhauMotLat-STRONG-39948616.mp3?st=DFMyo5Zif0QuG4tydc8w2Q&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/29/2/a/9/8/1766991970392_300.jpg"
      },
      {
        "key": "Co4NslS5s1If",
        "title": "MẤT TRÍ NHỚ TẠM THỜI",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "BEX",
          "WONBI",
          "PN",
          "O.D",
          "Lâm Anh",
          "Thái Lê Minh Hiếu",
          "LEON",
          "DYLAN"
        ],
        "duration": 198,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/db/28/myurshr9ej.mp3?st=u9Vp4GYeyXsIw6T4ICno0w&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/26/E/C/5/e/1766726595643_300.jpg"
      },
      {
        "key": "zb1Pzvii73im",
        "title": "BẬN TÂM",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "LAVM"
        ],
        "duration": 241,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/59/59/3qvzwcvomj.mp3?st=1Ip29EiivO27tRbANJ2PWA&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/16/Z/F/P/C/1765858524158_300.jpg"
      },
      {
        "key": "dNS7iGz7jBau",
        "title": "FOREVER SAY HI",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "BigDaddy",
          "OgeNus",
          "B Ray",
          "Phúc Du",
          "Hustlang Robber",
          "RIO",
          "Khoi Vu",
          "Lohan",
          "Bùi Duy Ngọc",
          "DILLAN",
          "Ryn Lee",
          "Hải Nam",
          "Jaysonlei",
          "CODYNAMVO",
          "Phạm Đình Thái Ngân",
          "Karik",
          "Vũ Cát Tường",
          "GILL",
          "Tez",
          "buitruonglinh",
          "Otis",
          "Negav",
          "Mason Nguyen",
          "Sơn.K",
          "CONGB",
          "Jey B",
          "Ngô Kiến Huy",
          "VƯƠNG BÌNH",
          "Nhâm Phương Nam",
          "Đỗ Nam Sơn"
        ],
        "duration": 297,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/df/a9/tikrzo4ebe.mp3?st=JFV3LJaPwNE1I1jhzP0ESQ&e=1794577137&a=0&p=0&r=6e33b92896ab3191d9175465972f8ce6",
        "image": "https://image-cdn.nct.vn/song/2025/12/20/G/Q/a/0/1766242406791_300.jpg"
      },
      {
        "key": "umJDoD7NYfA6",
        "title": "LIÊN KHÚC VŨ TRỤ SAY HI (HERMOSA - TADIDA - ĐOẠN KỊCH CÂM - HÚT)",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "EM XINH \"SAY HI\"",
          "Sơn.K",
          "CONGB",
          "CODYNAMVO",
          "Phạm Đình Thái Ngân",
          "Mỹ Mỹ",
          "Vũ Thảo My",
          "MAIQUINN",
          "Ánh Sáng AZA",
          "Ali Hoàng Dương",
          "Hải Đăng Doo"
        ],
        "duration": 344,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/9e/04/k0gtr2e8un.mp3?st=DorJfyHR0891BIVwGvVLKQ&e=1794577137&a=0&p=0&r=6e33b92896ab3191d9175465972f8ce6",
        "image": "https://image-cdn.nct.vn/song/2025/12/20/G/Q/a/0/1766242406791_300.jpg"
      },
      {
        "key": "BqqqXjrndL8F",
        "title": "LEMONADE",
        "artists": [
          "Don Raemo"
        ],
        "duration": 226,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/LEMONADE-DonRaemo-39820077.mp3?st=ujzOs21V0fg2XsKVBtOwbg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/18/f/6/c/0/1766036778226_300.jpg"
      },
      {
        "key": "X0JT4FJG99Ye",
        "title": "VIỆT NAM HƠN TỪNG NGÀY (HaNoi Concert Version)",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Saabirose",
          "Orange",
          "Muộii",
          "Lâm Bảo Ngọc",
          "LAMOON",
          "LyHan",
          "Vũ Thảo My",
          "桃子A1J",
          "Ngô Lan Hương",
          "MAIQUINN"
        ],
        "duration": 334,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/3b/59/fu2m2r7l86.mp3?st=xLBvJ5Mw0_nmGxvw7ywHcA&e=1794577137&a=0&p=0&r=6e33b92896ab3191d9175465972f8ce6",
        "image": "https://image-cdn.nct.vn/song/2025/12/19/4/Z/U/K/1766141907250_300.jpg"
      },
      {
        "key": "3aSv46sFJ8IZ",
        "title": "BEST OF LUCK (HaNoi Concert Version)",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Orange",
          "Bích Phương",
          "Phương Mỹ Chi",
          "LAMOON",
          "LyHan"
        ],
        "duration": 218,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/c8/8d/mjjux3tx15.mp3?st=LtgloLB7aLB_5X_vYGWztQ&e=1794662761&a=0&p=0&r=29602f5d4d14b506050fadfd3a19fc71",
        "image": "https://image-cdn.nct.vn/song/2025/12/19/4/Z/U/K/1766141907250_300.jpg"
      },
      {
        "key": "B6RS3zwR8Q56",
        "title": "too late (extended version)",
        "artists": [
          "MiQ",
          "Dusky",
          "GUrbane"
        ],
        "duration": 157,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/TooLatefeatGUrbane-MiQVietNamDuskyVietNamGUrbane-39717321.mp3?st=Np2q8vF2m-ex6CVTb31v0g&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/11/d/b/d/8/1765422723563_300.jpg"
      },
      {
        "key": "Efw2lMBCOzjh",
        "title": "AI YÊU ANH NHẤT",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "B Ray",
          "Negav",
          "VƯƠNG BÌNH",
          "GILL"
        ],
        "duration": 280,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/7a/43/7tlgsqnj2e.mp3?st=fV6FPiFiS75xpmsgqvBPSw&e=1794662765&a=0&p=0&r=5139126c1725263e2df4bf8abd91450f",
        "image": "https://image-cdn.nct.vn/song/2025/12/15/T/p/q/L/1765773309496_300.jpg"
      },
      {
        "key": "bwf9pzlWniSY",
        "title": "ĐOÁN XEM",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Karik",
          "buitruonglinh",
          "Ngô Kiến Huy",
          "Hải Nam",
          "OgeNus"
        ],
        "duration": 198,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/3d/2b/9rwyk5xkve.mp3?st=6NgJYL1H3INtlTN46xPAfA&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/12/15/T/p/q/L/1765773309496_300.jpg"
      },
      {
        "key": "0lREz3XxS8Bn",
        "title": "NGẤT NGÂY CON GÀ TÂY",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Sơn.K",
          "BigDaddy",
          "CONGB",
          "Mason Nguyen"
        ],
        "duration": 214,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/45/78/u8llpfnc5e.mp3?st=nywvfl_MxzOZw1IguWT3MA&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/12/15/T/p/q/L/1765773309496_300.jpg"
      },
      {
        "key": "8Ve2WTALN1bh",
        "title": "ĐẮM CHÌM",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Vũ Cát Tường",
          "Jey B",
          "Hustlang Robber",
          "Phạm Đình Thái Ngân",
          "Ryn Lee"
        ],
        "duration": 225,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/0f/7b/9v1iyj1o0o.mp3?st=pm3CQHkD4Dp-DiEbnV9hcg&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/12/15/T/p/q/L/1765773309496_300.jpg"
      },
      {
        "key": "Spiv84rJKKbb",
        "title": "Nơi Bắt Đầu",
        "artists": [
          "Pixel Neko",
          "Cầm"
        ],
        "duration": 164,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/NoiBatDauftCam-PixelNekoCam-39735079.mp3?st=Cws3XIGbEGnuLb0QBrWx6A&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/12/a/2/6/2/1765530010086_300.jpg"
      },
      {
        "key": "oIzSLwq7zFe3",
        "title": "WDYS",
        "artists": [
          "Pixel Neko",
          "Rhosy"
        ],
        "duration": 185,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/WDYSftRhosy-PixelNekoRhosy-39735751.mp3?st=BGxdgju4OAixBkPHQ1yfpw&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/12/a/2/6/2/1765531468395_300.jpg"
      },
      {
        "key": "asVcOIL6hQbZ",
        "title": "điều vô tri nhất (xmas version)",
        "artists": [
          "Kai Đinh",
          "MIN",
          "Hoàng Dũng"
        ],
        "duration": 246,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/DieuVoTriNhatxmasVersion-KaiDinhMINHoangDung-39668411.mp3?st=zyxgzilgQBHxAWHrzsSo2Q&e=1794662763&a=0&p=0&r=25455659e81a80b06f2ad96e5e4a6aae",
        "image": "https://image-cdn.nct.vn/song/2025/12/08/7/7/8/0/1765169522676_300.jpg"
      },
      {
        "key": "jQjwLvlhKazj",
        "title": "CHỜ ANH VỀ",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "B Ray",
          "AMEE"
        ],
        "duration": 214,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/8d/ce/il05jk7ntx.mp3?st=MnO8fLakqN8ABP_6NXLo4A&e=1794577136&a=0&p=0&r=63cb9f18e712905f999a39d9a8481e94",
        "image": "https://image-cdn.nct.vn/song/2025/12/08/V/Y/X/f/1765165771131_300.jpg"
      },
      {
        "key": "gUM2YTZGysqB",
        "title": "MỜI ĐOÀN MÌNH LÊN SÀN",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "GILL"
        ],
        "duration": 221,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/ca/7e/vbkogwdmd8.mp3?st=GLJN-nRxeVxay66u_bLkJQ&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/12/08/V/Y/X/f/1765165771131_300.jpg"
      },
      {
        "key": "yWsQklbPkm1n",
        "title": "ILLUSION",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Vũ Cát Tường"
        ],
        "duration": 287,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/30/e1/dnmq1n55s8.mp3?st=kNO9G_Gnp3PUbxTJ6Yq6aA&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/12/08/V/Y/X/f/1765165771131_300.jpg"
      },
      {
        "key": "hQPho7tubnzY",
        "title": "KHÔNG BIẾT PHẢI NÓI GÌ, KHÔNG BIẾT PHẢI LÀM SAO",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "VƯƠNG BÌNH"
        ],
        "duration": 321,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/8b/92/lg2wfm7hvx.mp3?st=hP2IaaYnhv1Qp41prPll8A&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/12/08/V/Y/X/f/1765165771131_300.jpg"
      }
    ]
  },
  {
    "id": "playlist-rap-viet-thinh-hanh",
    "name": "🎤 BXH Rap Việt Tiết Tấu & Năng Lượng",
    "description": "Bảng xếp hạng 100 bản Rap & Hip-Hop Việt flow cuốn, beat căng, hài hước và bùng nổ năng lượng từ Rap Việt, HIEUTHUHAI, JustaTee, Karik, Double2T, BigDaddy, HURRYKNG, Pháp Kiều, Huỳnh James... Không nhạc buồn/lofi.",
    "createdAt": "2026-12-14T12:40:17.534Z",
    "version": "2.6.0",
    "songs": [
      {
        "key": "IHIi82CDXKDo",
        "title": "WALK",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "HURRYKNG",
          "HIEUTHUHAI",
          "Negav",
          "Pháp Kiều",
          "Isaac"
        ],
        "duration": 232,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio259/WalkFeatHurrykngHieuthuhaiNegavPhapKieuIsaac-ANHTRAISAYHI-15770778.mp3?st=xTvhaVS6C7zZsh08pDOXzg&e=1794577136&a=0&p=0&r=7b9cbbb321d78ed7de611debde459459",
        "image": "https://image-cdn.nct.vn/song/2024/08/17/f/b/4/4/1723893395674_300.jpg"
      },
      {
        "key": "n3QoQ1P5WLHS",
        "title": "Tay-lai Pr0 (Tây-lai Pr0)",
        "artists": [
          "JustaTee",
          "Double2T",
          "RAP VIỆT"
        ],
        "duration": 258,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio181/TaylaiPr0TaylaiPr0featJustateeDouble2t-RAPVIET-11540501.mp3?st=5dQxSKIWxfKPjVQV6a8mwg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2023/09/09/9/1/e/5/1694255781566_300.jpg"
      },
      {
        "key": "vJgL3DaveP8T",
        "title": "Từ A Đến Z",
        "artists": [
          "24k.Right",
          "RAP VIỆT"
        ],
        "duration": 197,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio175/TuADenZFeat24kright-RAPVIET-11123998.mp3?st=i4nK4Eid_WZHeFYCSElyCA&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2023/08/25/b/5/0/5/1692965578320_300.jpg"
      },
      {
        "key": "ePuveeRWFQPT",
        "title": "Vải Thiều",
        "artists": [
          "Karik",
          "SMO",
          "RAP VIỆT"
        ],
        "duration": 190,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio181/VaiThieuFeatKarikSmo-RAPVIET-11540498.mp3?st=QUtf1xpgMr4jtKToBvCjBg&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2023/09/09/9/1/e/5/1694255781566_300.jpg"
      },
      {
        "key": "phCXQoa5sVXU",
        "title": "CÓ EM VUI",
        "artists": [
          "RAP VIỆT",
          "Ngắn"
        ],
        "duration": 224,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio271/CoEmVuiFeatNgan-RAPVIET-16313128.mp3?st=ht40jxp4-y71GTlbsUqp_w&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2024/10/04/1/9/d/7/1728054066115_300.jpg"
      },
      {
        "key": "QnXfeWz3oYtd",
        "title": "CỘNG",
        "artists": [
          "RAP VIỆT",
          "Nhật Hoàng",
          "Lil Van"
        ],
        "duration": 222,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio276/CongFeatNhatHoangLilVan-RAPVIET-16560299.mp3?st=pftnHrUfvfuj3sep6pRTwA&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2024/10/25/e/f/7/3/1729872055681_300.jpg"
      },
      {
        "key": "k6WpGO5sdgOk",
        "title": "Baby Gọi Cho Anh",
        "artists": [
          "CAPTAIN BOY",
          "UMIE",
          "RAP VIỆT"
        ],
        "duration": 178,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio165/BabyGoiChoAnhFeatCaptainUmie-RAPVIET-10126626.mp3?st=bdjVYHhZ00P0rAYZtUYHag&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2023/07/14/b/6/b/1/1689345321829_300.jpg"
      },
      {
        "key": "fXl25DgC421i",
        "title": "Một Công Đôi Việc",
        "artists": [
          "HURRYKNG",
          "HIEUTHUHAI",
          "RAP VIỆT"
        ],
        "duration": 255,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio170/MotCongDoiViecFeatHurrykngHieuthuhai-RAPVIET-10574051.mp3?st=SS0i-ultj8MNvUWMNfl0PA&e=1794577136&a=0&p=0&r=7b9cbbb321d78ed7de611debde459459",
        "image": "https://image-cdn.nct.vn/song/2023/08/05/3/1/c/1/1691173062137_300.jpg"
      },
      {
        "key": "9E0fuizURkYA",
        "title": "dỗi ít thôi ôm đê (ShenlongZ Remix)",
        "artists": [
          "Phúc Du",
          "AMEE"
        ],
        "duration": 189,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2032/DoiItThoiOmDeShenlongZRemix-PhucDuAMEE-8380820.mp3?st=p9dtKgPWUT6lH7e0YR8q4Q&e=1794577136&a=0&p=0&r=63cb9f18e712905f999a39d9a8481e94",
        "image": "https://image-cdn.nct.vn/song/2022/12/07/5/6/5/7/1670383191949_300.jpg"
      },
      {
        "key": "HY5DEKRfxGhb",
        "title": "TRAI HỌ VŨ",
        "artists": [
          "RAP VIỆT",
          "GILL",
          "ICY FAMOU$"
        ],
        "duration": 216,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio281/TraiHoVuFeatGillIcyFamou-RAPVIET-16732468.mp3?st=p9UWZVqlUSjQ51uUtWRcHg&e=1794577137&a=0&p=0&r=6e33b92896ab3191d9175465972f8ce6",
        "image": "https://image-cdn.nct.vn/song/2024/11/16/3/6/e/7/1731692702127_300.jpg"
      },
      {
        "key": "PYOHqKw9GimB",
        "title": "Tình Yêu Màu Nắng",
        "artists": [
          "Đoàn Thúy Trang",
          "BigDaddy"
        ],
        "duration": 285,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2037/TinhYeuMauNang-DoanThuyTrang-8899940.mp3?st=eNmxC7a0hBU4-FusHpHqfw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2023/03/24/3/2/2/6/1679658021838_300.jpg"
      },
      {
        "key": "Mrg5s5IfnvUx",
        "title": "Lời Đường Mật (Remix)",
        "artists": [
          "Lyly",
          "HIEUTHUHAI"
        ],
        "duration": 276,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui1008/LoiDuongMatRemix-LylyHIEUTHUHAI-6859730.mp3?st=7GVEWp5vB0ZW8AuWDhmfgg&e=1794568319&a=8&p=0&r=763a6e71-413f-4016-ab1e-6a274444200a",
        "image": "https://image-cdn.nct.vn/song/2020/12/03/6/a/a/3/1606987904645_300.jpg"
      },
      {
        "key": "2qZT9niJWble",
        "title": "Take It Easy",
        "artists": [
          "Liu Grace",
          "RAP VIỆT"
        ],
        "duration": 164,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio170/TakeItEasyFeatLiuGrace-RAPVIET-10574052.mp3?st=o_wOomV9iO3FR4JXOwXqVQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2023/08/05/3/1/c/1/1691173062137_300.jpg"
      },
      {
        "key": "bZD1VVSYpOpS",
        "title": "Do For Love",
        "artists": [
          "B Ray",
          "AMEE"
        ],
        "duration": 189,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui995/DoForLove-AMeeBRay-6221980.mp3?st=Y9EMMFxfpyHJuam2GW1meg&e=1794577136&a=0&p=0&r=63cb9f18e712905f999a39d9a8481e94",
        "image": "https://image-cdn.nct.vn/song/2020/02/11/d/4/5/a/1581406608326_300.jpg"
      },
      {
        "key": "H1HnswFaeEkP",
        "title": "Mr Say Đắm",
        "artists": [
          "1DEE"
        ],
        "duration": 191,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui1003/MrSayDam-1DEE-6651985.mp3?st=9Pfv4hC1FOJqmdVNxSBOiQ&e=1794568319&a=8&p=0&r=763a6e71-413f-4016-ab1e-6a274444200a",
        "image": "https://image-cdn.nct.vn/song/2020/09/21/9/4/2/4/1600675444626_300.jpg"
      },
      {
        "key": "0vDM6esY9Uem",
        "title": "I Luv U Chucamo",
        "artists": [
          "Hino",
          "Titie",
          "Daduc"
        ],
        "duration": 179,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2022/ILuvYouChucamo-HinoTitieDaduc-7486544.mp3?st=OOdP_u1_9cv1ita26SeXFQ&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2022/06/15/f/f/d/8/1655287454354_300.jpg"
      },
      {
        "key": "cnOYrRTVw5xV",
        "title": "một người như thế",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "WEAN",
          "Pháp Kiều",
          "CoolKid",
          "HURRYKNG"
        ],
        "duration": 274,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2608/be/66/hjs588w69u.mp3?st=Veo84k9qbirBythJ4Wxyzg&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/08/14/t/8/e/K/1786702328021_300.jpg"
      },
      {
        "key": "angpyBCuxkfu",
        "title": "MRT (feat. Xuân Định K.Y, buitruonglinh, CAPTAIN BOY & HYO)",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Xuân Định K.Y",
          "buitruonglinh",
          "CAPTAIN BOY",
          "HYO"
        ],
        "duration": 331,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2608/27/2b/lrt1fwvb5z.mp3?st=2zSeobVsVrgp3tOiCmg1Ng&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/08/07/B/9/p/M/1786092367635_300.jpg"
      },
      {
        "key": "uMTU7xlx3BOG",
        "title": "TIỂU THUYẾT TÌNH YÊU 2026",
        "artists": [
          "Freaky",
          "Hành Or",
          "Pinny",
          "Hổ"
        ],
        "duration": 189,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/71/69/bf7i70bbd1.mp3?st=BODsVaQkzHywkeGYkZvBTQ&e=1794577139&a=0&p=0&r=e9d640806fdc94face6305b502720edc",
        "image": "https://image-cdn.nct.vn/song/2026/07/15/c/c/9/8/1784098925534_300.jpg"
      },
      {
        "key": "cOztSq7WhQmT",
        "title": "MẤT LA BÀN",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Pháp Kiều",
          "Thể Thiên",
          "Đặng Hồng Hải",
          "VƯƠNG BÌNH",
          "TorySax"
        ],
        "duration": 244,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/34/77/kcw3xondxp.mp3?st=z5dL4mGc4LOVXXVbp1LK_g&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/24/V/2/2/4/1784877877927_300.jpg"
      },
      {
        "key": "tvDTOCZAUcvb",
        "title": "CÓ GÌ ĐÂU MÀ CAY",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "CAPTAIN BOY",
          "CoolKid",
          "IVAN",
          "Xuân Định K.Y",
          "leonsash"
        ],
        "duration": 288,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/6f/12/smvquq0n4q.mp3?st=XSt7V9eDKhXV_gwvdJMHug&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/24/V/2/2/4/1784877877927_300.jpg"
      },
      {
        "key": "hcIGyvMliDh9",
        "title": "GENTLEMAN",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "KIMLONG",
          "HURRYKNG",
          "Jaysonlei",
          "DILLAN",
          "Kobe Thuy Trio",
          "Pierre Renaud",
          "Misha Krasnopolsky"
        ],
        "duration": 262,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/5d/c8/jqmgnktdb9.mp3?st=BNeXZgyWLH0Sj7aS2cJxMw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/24/V/2/2/4/1784877877927_300.jpg"
      },
      {
        "key": "K5sM5HjDRSGk",
        "title": "IDNAT (IM ĐỢI NGƯỜI ANH THƯƠNG)",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Wren Evans",
          "IVAN",
          "CAPTAIN BOY",
          "Thể Thiên"
        ],
        "duration": 239,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/ce/3a/9pr3er43fk.mp3?st=Bx8YihX9FFeLLZNITVlcNQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/10/6/g/w/v/1783666342729_300.jpg"
      },
      {
        "key": "N4mj3v5s9vg0",
        "title": "XOAY VÒNG",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "HURRYKNG",
          "CONGB",
          "JSOL",
          "VƯƠNG BÌNH",
          "KADO (Việt Nam)",
          "Reeze",
          "Hoa Xuân Đức"
        ],
        "duration": 205,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/e8/1a/5nymfjts9z.mp3?st=ejwpt4wGErIUHkyG-JjIOg&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/10/6/g/w/v/1783666342729_300.jpg"
      },
      {
        "key": "8midsCPVi5RD",
        "title": "BAD NIGHT",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Dương Domic",
          "Pháp Kiều",
          "Đặng Hồng Hải",
          "Ali Hoàng Dương"
        ],
        "duration": 233,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/e4/b7/h8l93x8mtn.mp3?st=r7_KCT7MQrIktMzmiQjViA&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/10/6/g/w/v/1783666342729_300.jpg"
      },
      {
        "key": "VtFikTfhGn51",
        "title": "TOGETHER WE SHINE",
        "artists": [
          "TINH HÀ \"SAY HI\"",
          "Dương Domic",
          "Pháp Kiều",
          "JSOL",
          "buitruonglinh",
          "Sơn.K",
          "CONGB",
          "VƯƠNG BÌNH",
          "Đặng Hồng Hải",
          "IVAN",
          "HURRYKNG",
          "Song Luân",
          "CODYNAMVO",
          "CoolKid",
          "Jaysonlei",
          "HYO",
          "Thể Thiên",
          "Wren Evans",
          "KIMLONG",
          "CAPTAIN BOY",
          "WEAN",
          "Xuân Định K.Y",
          "Quang Hùng MasterD",
          "DILLAN",
          "Ali Hoàng Dương"
        ],
        "duration": 316,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/ed/14/o66j2p71a9.mp3?st=J9yhVRCcr4HCSLyHXwhchQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/06/h/8/e/9/1783310563751_300.jpg"
      },
      {
        "key": "Av1DAF4io4FO",
        "title": "ilovesieuthi",
        "artists": [
          "GiGi Hương Giang",
          "OSAD"
        ],
        "duration": 233,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2606/b6/95/bru26t4z3l.mp3?st=sBRcwAymZSfmH-EPrFdrvw&e=1794577140&a=0&p=0&r=837f31afded567a2aa3b777a80fff978",
        "image": "https://image-cdn.nct.vn/song/2026/06/26/c/4/1/7/1782474293780_300.jpg"
      },
      {
        "key": "3E8MqjSiYqgC",
        "title": "Sóc Sơn, Cầu Giấy, Hai Bà",
        "artists": [
          "Xonic",
          "Danh Chính"
        ],
        "duration": 179,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2606/47/44/hso3ju7i9l.mp3?st=K9qmeJv5SmeyApL_7UiFFw&e=1794662790&a=0&p=0&r=257a726360a7397b6e2872728c9ab189",
        "image": "https://image-cdn.nct.vn/song/2026/06/23/a/e/1/9/1782209986373_300.jpg"
      },
      {
        "key": "kMSklxsOL3yq",
        "title": "Ca Đêm",
        "artists": [
          "yb.rookie"
        ],
        "duration": 142,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/CaDem-ybrookie-42091173.mp3?st=vy5SiAQIpbVKd62W3LkdMQ&e=1794662784&a=0&p=0&r=c5d3646fed90d795ddc46bbf0447fc01",
        "image": "https://image-cdn.nct.vn/song/2026/06/08/4/3/3/3/1780903761517_300.jpg"
      },
      {
        "key": "nWAVb8CzvLEH",
        "title": "Đêm Trăng Xa Nhớ",
        "artists": [
          "Đoàn Thúy Trang",
          "Double2T"
        ],
        "duration": 267,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/DemTrangXaNho-DoanThuyTrangDouble2T-41673271.mp3?st=dtjCXnFUHZJgS4Vl6BQOlw&e=1794577144&a=0&p=0&r=155371077a83c7b2327d92589cd0fbc6",
        "image": "https://image-cdn.nct.vn/song/2026/05/08/b/4/d/d/1778239434208_300.jpg"
      },
      {
        "key": "xoKLwsfto7Ug",
        "title": "Lên Rừng Xuống Biển",
        "artists": [
          "Đoàn Thúy Trang",
          "Phúc Du"
        ],
        "duration": 225,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/LenRungXuongBien1-DoanThuyTrangPhucDu-41621654.mp3?st=UoNAMvIUeH18amqdvNKHRQ&e=1794577144&a=0&p=0&r=155371077a83c7b2327d92589cd0fbc6",
        "image": "https://image-cdn.nct.vn/song/2026/05/05/9/1/6/8/1777960285801_300.jpg"
      },
      {
        "key": "IEyBi4PqUVZU",
        "title": "ĐÔI KHI",
        "artists": [
          "DANMY"
        ],
        "duration": 143,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/DOIKHI-DANMY-40953885.mp3?st=cB-HZzFxxELzdIvWei9bHA&e=1794662789&a=0&p=0&r=8904b60250eec3f1944fc805f7635349",
        "image": "https://image-cdn.nct.vn/song/2026/03/17/1/7/6/1/1773721907874_300.jpg"
      },
      {
        "key": "dNS7iGz7jBau",
        "title": "FOREVER SAY HI",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "BigDaddy",
          "OgeNus",
          "B Ray",
          "Phúc Du",
          "Hustlang Robber",
          "RIO",
          "Khoi Vu",
          "Lohan",
          "Bùi Duy Ngọc",
          "DILLAN",
          "Ryn Lee",
          "Hải Nam",
          "Jaysonlei",
          "CODYNAMVO",
          "Phạm Đình Thái Ngân",
          "Karik",
          "Vũ Cát Tường",
          "GILL",
          "Tez",
          "buitruonglinh",
          "Otis",
          "Negav",
          "Mason Nguyen",
          "Sơn.K",
          "CONGB",
          "Jey B",
          "Ngô Kiến Huy",
          "VƯƠNG BÌNH",
          "Nhâm Phương Nam",
          "Đỗ Nam Sơn"
        ],
        "duration": 297,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/df/a9/tikrzo4ebe.mp3?st=JFV3LJaPwNE1I1jhzP0ESQ&e=1794577137&a=0&p=0&r=6e33b92896ab3191d9175465972f8ce6",
        "image": "https://image-cdn.nct.vn/song/2025/12/20/G/Q/a/0/1766242406791_300.jpg"
      },
      {
        "key": "cR5LoawvLAr5",
        "title": "ALL EYES ON US (REMIX)",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "BigDaddy",
          "OgeNus",
          "B Ray",
          "Phúc Du",
          "Hustlang Robber",
          "RIO",
          "Khoi Vu",
          "Lohan",
          "Bùi Duy Ngọc",
          "DILLAN",
          "Ryn Lee",
          "Hải Nam",
          "Jaysonlei",
          "CODYNAMVO",
          "Phạm Đình Thái Ngân",
          "Karik",
          "Vũ Cát Tường",
          "GILL",
          "Tez",
          "buitruonglinh",
          "Otis",
          "Negav",
          "Mason Nguyen",
          "Sơn.K",
          "CONGB",
          "Jey B",
          "Ngô Kiến Huy",
          "VƯƠNG BÌNH",
          "Nhâm Phương Nam",
          "Đỗ Nam Sơn"
        ],
        "duration": 192,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/29/a4/sclk5c7ll0.mp3?st=t8mRWnBieVezcWmBtdqTzw&e=1794577137&a=0&p=0&r=6e33b92896ab3191d9175465972f8ce6",
        "image": "https://image-cdn.nct.vn/song/2025/12/20/G/Q/a/0/1766242406791_300.jpg"
      },
      {
        "key": "Efw2lMBCOzjh",
        "title": "AI YÊU ANH NHẤT",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "B Ray",
          "Negav",
          "VƯƠNG BÌNH",
          "GILL"
        ],
        "duration": 280,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/7a/43/7tlgsqnj2e.mp3?st=fV6FPiFiS75xpmsgqvBPSw&e=1794662765&a=0&p=0&r=5139126c1725263e2df4bf8abd91450f",
        "image": "https://image-cdn.nct.vn/song/2025/12/15/T/p/q/L/1765773309496_300.jpg"
      },
      {
        "key": "bwf9pzlWniSY",
        "title": "ĐOÁN XEM",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Karik",
          "buitruonglinh",
          "Ngô Kiến Huy",
          "Hải Nam",
          "OgeNus"
        ],
        "duration": 198,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/3d/2b/9rwyk5xkve.mp3?st=6NgJYL1H3INtlTN46xPAfA&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/12/15/T/p/q/L/1765773309496_300.jpg"
      },
      {
        "key": "0lREz3XxS8Bn",
        "title": "NGẤT NGÂY CON GÀ TÂY",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Sơn.K",
          "BigDaddy",
          "CONGB",
          "Mason Nguyen"
        ],
        "duration": 214,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/45/78/u8llpfnc5e.mp3?st=nywvfl_MxzOZw1IguWT3MA&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/12/15/T/p/q/L/1765773309496_300.jpg"
      },
      {
        "key": "5rMDcdAoKzAZ",
        "title": "Nhạc Tình",
        "artists": [
          "Văn Mai Hương",
          "HURRYKNG"
        ],
        "duration": 237,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/NhacTinh-VanMaiHuongHURRYKNG-39474248.mp3?st=F_y3eoj7PgCx3AYplGFM7w&e=1794577143&a=0&p=0&r=07c728d1fbc10979898289c700d8d53c",
        "image": "https://image-cdn.nct.vn/song/2025/11/20/b/9/6/4/1763613726416_300.jpg"
      },
      {
        "key": "jQjwLvlhKazj",
        "title": "CHỜ ANH VỀ",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "B Ray",
          "AMEE"
        ],
        "duration": 214,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/8d/ce/il05jk7ntx.mp3?st=MnO8fLakqN8ABP_6NXLo4A&e=1794577136&a=0&p=0&r=63cb9f18e712905f999a39d9a8481e94",
        "image": "https://image-cdn.nct.vn/song/2025/12/08/V/Y/X/f/1765165771131_300.jpg"
      },
      {
        "key": "gRELySVNr5Cq",
        "title": "TIỆC VUI CÓ BẠN HIỀN",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "BigDaddy"
        ],
        "duration": 193,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/11/81/271msxh31z.mp3?st=CHkBgPZ6vbFmH2WuhzHXNw&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/12/08/V/Y/X/f/1765165771131_300.jpg"
      },
      {
        "key": "to8MKiPWZmr8",
        "title": "VẠN LÝ ĐỘC HÀNH",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Karik"
        ],
        "duration": 234,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/56/84/jk94z6tdpe.mp3?st=-mxwm73UIFQImAi8LChRlQ&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/12/01/4/9/s/9/1764562044103_300.jpg"
      },
      {
        "key": "41ZveS20621N",
        "title": "NỠ LÒNG ĐỒNG Ý",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "B Ray",
          "Karik",
          "CODYNAMVO",
          "GILL",
          "Ryn Lee"
        ],
        "duration": 289,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/de/da/jg8tzysxzf.mp3?st=37cL1jgyPcH558piTdQSyg&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/11/24/x/s/k/Q/1763957213536_300.jpg"
      },
      {
        "key": "ljxRTVWmdNfT",
        "title": "CŨNG MAY LÀ Ế",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "B Ray",
          "Karik",
          "CODYNAMVO",
          "GILL",
          "Ryn Lee"
        ],
        "duration": 222,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/98/f0/z0qdlvettt.mp3?st=ZS_x9AjK-SxNTLqSdJxj7A&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/11/17/Y/f/D/T/1763353192712_300.jpg"
      },
      {
        "key": "J5xOEbsDPlCR",
        "title": "KẺ HAI LỜI",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "buitruonglinh",
          "BigDaddy",
          "Phúc Du",
          "Đỗ Nam Sơn",
          "VƯƠNG BÌNH"
        ],
        "duration": 249,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/5d/50/gsebtxqf64.mp3?st=0eG6LefnggB1SF9oWOhI7A&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/11/17/Y/f/D/T/1763353192712_300.jpg"
      },
      {
        "key": "0oJUVaYng4pQ",
        "title": "ĐÊM GIÁNG SINH MÙA HẠ",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "buitruonglinh",
          "BigDaddy",
          "Phúc Du",
          "Đỗ Nam Sơn",
          "VƯƠNG BÌNH"
        ],
        "duration": 327,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/a7/04/ngioplo8s4.mp3?st=DdjeAyq3Q2i1cUFbrNT0Kg&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/11/17/Y/f/D/T/1763353192712_300.jpg"
      },
      {
        "key": "S6p5KPsolGCm",
        "title": "TO YOUR EX",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "BigDaddy",
          "Hải Nam",
          "Tez",
          "GILL",
          "Jey B",
          "Orange"
        ],
        "duration": 267,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/34/60/eolexdtmr2.mp3?st=U6BWzFX8DrTQBQWUC3UxPw&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/11/11/Z/c/C/s/1762836848452_300.jpg"
      },
      {
        "key": "vdXhGFEWSIMh",
        "title": "ĐOẠN KỊCH CÂM",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "CONGB",
          "Negav",
          "B Ray",
          "CODYNAMVO",
          "Phạm Đình Thái Ngân",
          "Mỹ Mỹ"
        ],
        "duration": 241,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/f4/eb/5yhdkqr2nz.mp3?st=FadsrrYOt47Uwhxcm73Igg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/11/03/D/2/u/R/1762160793118_300.jpg"
      },
      {
        "key": "7UwInkWOWovV",
        "title": "HƠN LÀ BẠN",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Ngô Kiến Huy",
          "Vũ Cát Tường",
          "Karik",
          "VƯƠNG BÌNH",
          "Sơn.K",
          "MIN"
        ],
        "duration": 227,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/8d/9e/gury2oy033.mp3?st=KQ4IxuqlIMir4biIbm_Nng&e=1794662763&a=0&p=0&r=25455659e81a80b06f2ad96e5e4a6aae",
        "image": "https://image-cdn.nct.vn/song/2025/11/03/D/2/u/R/1762160793118_300.jpg"
      },
      {
        "key": "IldLsTe0uzYT",
        "title": "EM ĐÃ CHỜ ANH BAO LÂU",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Phúc Du",
          "RIO",
          "OgeNus",
          "Bùi Duy Ngọc",
          "Otis",
          "52Hz"
        ],
        "duration": 317,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/ff/16/edsn51cg56.mp3?st=gVK-z1zO30MaphnvcY6hiQ&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/11/03/D/2/u/R/1762160793118_300.jpg"
      },
      {
        "key": "bCYpIG17s0r0",
        "title": "ĐÃ TỪNG",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Karik",
          "Ngô Kiến Huy",
          "Bùi Duy Ngọc"
        ],
        "duration": 281,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2510/91/91/z0uer2cr9y.mp3?st=0huibFtp_r_tyjU51KlYmw&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/10/20/Q/r/z/y/1760931740400_300.jpg"
      },
      {
        "key": "UaLfd0LhLCLc",
        "title": "THOÁT RA KHỎI EM",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "RIO",
          "Phúc Du",
          "Phạm Đình Thái Ngân",
          "Jey B"
        ],
        "duration": 257,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2510/d6/9a/nlzuiw9raw.mp3?st=gWQVbjtK35d8dnQxYXrzgA&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/10/20/Q/r/z/y/1760931740400_300.jpg"
      },
      {
        "key": "29TbU53HhESu",
        "title": "3 CHÌM 7 NỔI",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "B Ray",
          "BigDaddy",
          "Jaysonlei",
          "OgeNus"
        ],
        "duration": 245,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2510/ec/64/arw7wbzvpt.mp3?st=4TClteQ1gGN1Bc0361Kp3A&e=1794662777&a=0&p=0&r=a6e0c0c4faedf73ef507107b859655b0",
        "image": "https://image-cdn.nct.vn/song/2025/10/13/G/i/t/4/1760329180626_300.jpg"
      },
      {
        "key": "x5v1Tk2Ubvx0",
        "title": "Gọi Cháy Máy",
        "artists": [
          "Kay Trần"
        ],
        "duration": 213,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/GoiChayMay-KayTran-38692107.mp3?st=gxGzZUrmemZRnrpBwvwPKw&e=1794662797&a=0&p=0&r=3b2fa6f5a7b7838a9b591ef761b92eb2",
        "image": "https://image-cdn.nct.vn/song/2025/09/23/d/3/0/5/1758623679353_300.jpg"
      },
      {
        "key": "Z8vq9PRQpd9A",
        "title": "THIÊU THÂN",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Khoi Vu",
          "B Ray",
          "Ryn Lee",
          "Phạm Đình Thái Ngân",
          "Bùi Duy Ngọc"
        ],
        "duration": 202,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2509/dc/68/vyubsz8bdy.mp3?st=n89w5Vb6Q8kI8dgWz6eU5A&e=1794577137&a=0&p=0&r=6e33b92896ab3191d9175465972f8ce6",
        "image": "https://image-cdn.nct.vn/song/2025/09/29/o/W/i/k/1759119226418_300.jpg"
      },
      {
        "key": "OO3SZc0RTLlf",
        "title": "NGƯỜI YÊU CHƯA SINH RA",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "OgeNus",
          "BigDaddy",
          "Phúc Du",
          "Hustlang Robber",
          "DILLAN"
        ],
        "duration": 234,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2509/29/cf/gowttcm4am.mp3?st=IRlOHt6jxoIFeXBhl4B1kw&e=1794662785&a=0&p=0&r=8b20f184bdf8bd7c11ad9e8b1320a06d",
        "image": "https://image-cdn.nct.vn/song/2025/09/29/o/W/i/k/1759119226418_300.jpg"
      },
      {
        "key": "kk5K7brQLHqd",
        "title": "ĐỘC NHẤT VÔ NHỊ",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Karik",
          "Vũ Cát Tường",
          "GILL",
          "Tez",
          "buitruonglinh",
          "Otis",
          "Negav",
          "Mason Nguyen",
          "Sơn.K",
          "CONGB",
          "Jey B",
          "Ngô Kiến Huy",
          "VƯƠNG BÌNH",
          "Nhâm Phương Nam",
          "Đỗ Nam Sơn"
        ],
        "duration": 259,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2509/05/da/8xr7arqlt4.mp3?st=jNrpDQK7m5CcqPF9bPxsTQ&e=1794662765&a=0&p=0&r=5139126c1725263e2df4bf8abd91450f",
        "image": "https://image-cdn.nct.vn/song/2025/09/22/8/2/H/n/1758513735386_300.jpg"
      },
      {
        "key": "0xfmXrPXLLqm",
        "title": "LAMMOM",
        "artists": [
          "LAMOON",
          "JustaTee"
        ],
        "duration": 240,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/LAMMOM-LAMOONJustaTee-38289124.mp3?st=Ry7dy3GvGlqoGXZ8oVMdpw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/08/28/a/8/1/2/1756373711209_300.jpg"
      },
      {
        "key": "HWTBZYmwjnb0",
        "title": "CÔ ẤY KHÔNG YÊU ANH",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Bảo Anh",
          "Phúc Du"
        ],
        "duration": 247,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2508/b2/a6/5jal81f6mx.mp3?st=FUNSnnIPYQHtNXcHbDXSlg&e=1794662768&a=0&p=0&r=903a4ca27bf6fac7a778b9967fadf1f3",
        "image": "https://image-cdn.nct.vn/song/2025/08/19/X/R/l/a/1755557789096_300.jpg"
      },
      {
        "key": "dfTPZswp95u6",
        "title": "Falling With You",
        "artists": [
          "Quân A.P",
          "Pháp Kiều"
        ],
        "duration": 216,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/FallingWithYou-QuanAPPhapKieu-37862204.mp3?st=q87gDRv8_vcVEDVfmOlcvA&e=1794577142&a=0&p=0&r=be238e5d6ae8b1a709c3a5225c958d87",
        "image": "https://image-cdn.nct.vn/song/2025/07/24/f/c/3/e/1753343755988_300.jpg"
      },
      {
        "key": "GwfNko87wkVK",
        "title": "Đến rồi lại đi",
        "artists": [
          "Rocky CDE"
        ],
        "duration": 101,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/DenRoiLaiDi-RockyCDE-37484530.mp3?st=eh_4dkQm_HfB7Benb5RESw&e=1794577137&a=0&p=0&r=a41d39994dac3234002e29a1115b89f0",
        "image": "https://image-cdn.nct.vn/song/2025/07/04/6/8/f/4/1751617314154_300.jpg"
      },
      {
        "key": "TSLJanQTQU34",
        "title": "Cơn Gió Tầm Thường",
        "artists": [
          "Rocky CDE",
          "Young CD"
        ],
        "duration": 196,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/ConGioTamThuong-RockyCDEYoungCD-37484527.mp3?st=0vJ22GT60SEDe6mx2bYRYQ&e=1794662787&a=0&p=0&r=f8ac4d5d7d1ab0c261970878a1bfbbfc",
        "image": "https://image-cdn.nct.vn/song/2025/07/04/6/8/f/4/1751617254316_300.jpg"
      },
      {
        "key": "hL81ZyZtw3XC",
        "title": "Nói Cho Anh Nghe",
        "artists": [
          "Rocky CDE"
        ],
        "duration": 173,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/NoiChoAnhNghe-RockyCDE-37484532.mp3?st=EUfdfeGxHz4SxydnxJJ64Q&e=1794662789&a=0&p=0&r=79b604337913699472cf3e4c10c9722d",
        "image": "https://image-cdn.nct.vn/song/2025/07/04/6/8/f/4/1751617349056_300.jpg"
      },
      {
        "key": "FCcDp3PVdtTU",
        "title": "về cẩn thận",
        "artists": [
          "Willistic",
          "Lu"
        ],
        "duration": 226,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/VeCanThan-WillisticLu-37164925.mp3?st=M54OIXenFrti8sJQhRYIpw&e=1794662788&a=0&p=0&r=11c57dea097289c5ea5a055c7ee45022",
        "image": "https://image-cdn.nct.vn/song/2025/06/14/a/8/d/7/1749895020280_300.jpg"
      },
      {
        "key": "mOwYWbIFhG99",
        "title": "con số chủ đạo",
        "artists": [
          "Willistic"
        ],
        "duration": 148,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/ConSoChuDao-Willistic-37164859.mp3?st=kv0FtLwxI4uxrw0nT0GLCw&e=1794662789&a=0&p=0&r=5f3d198043329a10ac014084b953bb9d",
        "image": "https://image-cdn.nct.vn/song/2025/06/14/a/8/d/7/1749892330206_300.jpg"
      },
      {
        "key": "8KGCPjMg2pC5",
        "title": "Nghĩ Nhiều",
        "artists": [
          "Hành Or",
          "Freaky"
        ],
        "duration": 192,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/NghiNhieu-HanhOrFreaky-36974541.mp3?st=4nS3tYf33NU2rcunxESdTA&e=1794577139&a=0&p=0&r=e9d640806fdc94face6305b502720edc",
        "image": "https://image-cdn.nct.vn/song/2025/05/21/0/8/a/b/1747816065241_300.jpg"
      },
      {
        "key": "zdYpHulgCxmT",
        "title": "Speech",
        "artists": [
          "Hành Or",
          "Hai Cơ"
        ],
        "duration": 194,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/Speech-HanhOrHaiCo-36974468.mp3?st=iGyDhiQuDDEgkPJ_xWdh6w&e=1794662790&a=0&p=0&r=257a726360a7397b6e2872728c9ab189",
        "image": "https://image-cdn.nct.vn/song/2025/05/21/0/8/a/b/1747815365407_300.jpg"
      },
      {
        "key": "QuQ5Abpdfad6",
        "title": "Đừng Phiền Anh (feat. Pháp Kiều)",
        "artists": [
          "Ali Hoàng Dương",
          "Pháp Kiều"
        ],
        "duration": 230,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/DungPhienAnhfeatPhapKieu-AliHoangDuongPhapKieu-36947727.mp3?st=EqK7lwof2ttoQKhhuySK-w&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/05/19/3/3/a/8/1747628343192_300.jpg"
      },
      {
        "key": "rqjHGxmTsles",
        "title": "12H",
        "artists": [
          "EREN",
          "prettyXIX"
        ],
        "duration": 156,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/12H-ERENVietNamprettyXIX-36807479.mp3?st=Dd3pDR5-7dV-MdPwsenb-Q&e=1794577138&a=0&p=0&r=3949b73b6c3eede348affb67103c0e94",
        "image": "https://image-cdn.nct.vn/song/2025/05/07/3/f/e/c/1746616074112_300.jpg"
      },
      {
        "key": "rxGSpLy5Z6Ln",
        "title": "GIỚI HẠN",
        "artists": [
          "EREN",
          "Bbynascar"
        ],
        "duration": 162,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/GIOIHAN-ERENVietNamBbynascar-36807408.mp3?st=o1hj4AWCY4uD9Wu0aGk8Cw&e=1794577138&a=0&p=0&r=3949b73b6c3eede348affb67103c0e94",
        "image": "https://image-cdn.nct.vn/song/2025/05/07/3/f/e/c/1746615934225_300.jpg"
      },
      {
        "key": "P2EqP2qzJ9CT",
        "title": "BÊN ANH",
        "artists": [
          "EREN",
          "Lil Liem"
        ],
        "duration": 137,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/BENANH-ERENVietNamLilLiem-36807375.mp3?st=XMNh4S4QSGT9nGg51QdAVA&e=1794577138&a=0&p=0&r=3949b73b6c3eede348affb67103c0e94",
        "image": "https://image-cdn.nct.vn/song/2025/05/07/3/f/e/c/1746615861231_300.jpg"
      },
      {
        "key": "4ndFajzrB9Zi",
        "title": "QUAY VỀ",
        "artists": [
          "EREN",
          "Bbynascar",
          "Taki"
        ],
        "duration": 183,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/QUAYVE-ERENVietNamBbynascarTakiVietNam-36807357.mp3?st=cGJiGMokBi2aKSox2YUiIQ&e=1794577138&a=0&p=0&r=3949b73b6c3eede348affb67103c0e94",
        "image": "https://image-cdn.nct.vn/song/2025/05/07/3/f/e/c/1746615797703_300.jpg"
      },
      {
        "key": "1ZppsSJUMFVb",
        "title": "Ba Giờ Đêm",
        "artists": [
          "ICY RIX",
          "ICY TENO"
        ],
        "duration": 158,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/BaGioDem-ICYRIXICYTENO-36583171.mp3?st=2vxmcADM4ZydbNlKG_aUvg&e=1794662784&a=0&p=0&r=c5d3646fed90d795ddc46bbf0447fc01",
        "image": "https://image-cdn.nct.vn/song/2025/04/16/b/b/0/4/1744796158651_300.jpg"
      },
      {
        "key": "wLxo8yLwV7zO",
        "title": "Tình Yêu An Toàn",
        "artists": [
          "ICY RIX",
          "ICY TENO"
        ],
        "duration": 186,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/TinhYeuAnToan-ICYRIXICYTENO-36583052.mp3?st=2I4cPgUPrgAJFStG1rki_g&e=1794662785&a=0&p=0&r=6e4bec2ec9e223f79139c198bad378ab",
        "image": "https://image-cdn.nct.vn/song/2025/04/16/b/b/0/4/1744795717023_300.jpg"
      },
      {
        "key": "wQOz11sdcCgv",
        "title": "Dòng Thời Gian",
        "artists": [
          "LVK",
          "Bio S.A.P"
        ],
        "duration": 185,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/DongThoiGian-LVKBioSAP-36582818.mp3?st=HoiZVfbxf0uefMk6xfmp-A&e=1794662790&a=0&p=0&r=3c064ea3ecd84940df67cff8b757e746",
        "image": "https://image-cdn.nct.vn/song/2025/04/16/b/b/0/4/1744792482826_300.jpg"
      },
      {
        "key": "0Mw9cNKA1UGu",
        "title": "Lối Đi",
        "artists": [
          "Wheelie"
        ],
        "duration": 124,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/LoiDi-WheelieTre-35714118.mp3?st=9HFzkgB2Bf5jlv_JP6iQfw&e=1794662789&a=0&p=0&r=d6a7a07f4d7b025201927c2a599fdd59",
        "image": "https://image-cdn.nct.vn/song/2025/02/28/8/7/e/b/1740746497735_300.jpg"
      },
      {
        "key": "6QOTocKmm9Hk",
        "title": "SEE U",
        "artists": [
          "EREN",
          "SIXTYUPTOWN"
        ],
        "duration": 248,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/SEEU-ERENVietNamSIXTYUPTOWN-35710038.mp3?st=nTElR2UOhdBx8c5vMVWEfw&e=1794577138&a=0&p=0&r=3949b73b6c3eede348affb67103c0e94",
        "image": "https://image-cdn.nct.vn/song/2025/02/28/8/7/e/b/1740731675346_300.jpg"
      },
      {
        "key": "2BDP2Fwvnr5s",
        "title": "Em (Rap Version)",
        "artists": [
          "#SSdaRealest",
          "Thế Hùng Lương",
          "Tr.M"
        ],
        "duration": 269,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/EmRapVersion-SSdaRealestTheHungLuongTrM-35431945.mp3?st=eqE7VTAz3WL_jja3uIgoog&e=1794662782&a=0&p=0&r=f3e405c0bac8695a9856666d0c314ea6",
        "image": "https://image-cdn.nct.vn/song/2025/02/13/5/f/e/3/1739454520123_300.jpg"
      },
      {
        "key": "z4wyJlGPe0ey",
        "title": "Papurapapa (Tương Tư) (feat. Minsicko)",
        "artists": [
          "th?o",
          "Minsicko"
        ],
        "duration": 227,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/PapurapapaTuongTufeatMinsicko-thoMinsicko-35427528.mp3?st=GPPEc8o5tFW_35oyRGQf9w&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/02/13/5/f/e/3/1739423113428_300.jpg"
      },
      {
        "key": "RMdOin9lmLcd",
        "title": "THIGIO",
        "artists": [
          "Sickflow",
          "INC 3Fe",
          "EREN",
          "BAN"
        ],
        "duration": 192,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/THIGIO-INCSickVietNamINC3FeVietNamERENVietNamBANVietNam-35389462.mp3?st=H3HpLpeurc23QR40pQp1kA&e=1794577138&a=0&p=0&r=3949b73b6c3eede348affb67103c0e94",
        "image": "https://image-cdn.nct.vn/song/2025/02/11/1/4/d/a/1739253256559_300.jpg"
      },
      {
        "key": "Z6t240GdiLqc",
        "title": "Trước Khi Em Đến",
        "artists": [
          "Lửa",
          "Đào Duy Quý"
        ],
        "duration": 279,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/TruocKhiEmDen-LuaDaoDuyQuy-35025487.mp3?st=rzYnS6hAJD5hKl3XQnyBAg&e=1794577137&a=0&p=0&r=a41d39994dac3234002e29a1115b89f0",
        "image": "https://image-cdn.nct.vn/song/2025/01/10/3/6/6/d/1736503619680_300.jpg"
      },
      {
        "key": "xakV6eQEFYK6",
        "title": "Một Bài Hát Không Vui Mấy (Rap Version) (The Recap)",
        "artists": [
          "T.R.I",
          "Dangrangto"
        ],
        "duration": 236,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/MotBaiHatKhongVuiMayRapVersionTheRecap-TRIDangrangto-35051371.mp3?st=SsIjaLXuv1xNGm_yWPxhxw&e=1794662782&a=0&p=0&r=f3e405c0bac8695a9856666d0c314ea6",
        "image": "https://image-cdn.nct.vn/song/2025/01/13/f/f/d/6/1736746606807_300.jpg"
      },
      {
        "key": "PdrgADfo5USd",
        "title": "Người thật việc thật",
        "artists": [
          "Hổ",
          "Droppy"
        ],
        "duration": 192,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/NguoiThatViecThat-HoDroppy-17132057.mp3?st=T-k5l93Rxsy4cmvjOIQldQ&e=1794662788&a=0&p=0&r=01a62623bb284f75db1f158cd821387d",
        "image": "https://image-cdn.nct.vn/song/2024/12/30/d/6/6/8/1735573662027_300.jpg"
      },
      {
        "key": "Jk0vLQpKwi2h",
        "title": "Mang Về",
        "artists": [
          "Hổ",
          "Droppy",
          "Rich Choi",
          "Rocky CDE"
        ],
        "duration": 226,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/MangVe-HoDroppyRichChoiRockyCDE-17132041.mp3?st=XV6SdbCXcgWheIyryfomSQ&e=1794662788&a=0&p=0&r=11c57dea097289c5ea5a055c7ee45022",
        "image": "https://image-cdn.nct.vn/song/2024/12/30/d/6/6/8/1735573585614_300.jpg"
      },
      {
        "key": "PuW8We0LUVkf",
        "title": "Đôi khi",
        "artists": [
          "Hổ",
          "Droppy"
        ],
        "duration": 211,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/DoiKhi-HoDroppy-17131939.mp3?st=Kx3REQGunZGccNXn0cASbA&e=1794662789&a=0&p=0&r=8904b60250eec3f1944fc805f7635349",
        "image": "https://image-cdn.nct.vn/song/2024/12/30/d/6/6/8/1735573135518_300.jpg"
      },
      {
        "key": "C2OnyO3foaLZ",
        "title": "KISS ME",
        "artists": [
          "EREN",
          "Bbynascar",
          "VCC Left Hand"
        ],
        "duration": 234,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/KISSME-ERENVietNamBbynascarVCCLeftHand-17059205.mp3?st=zleMRa_UOZv0bE8K-B0cdQ&e=1794577138&a=0&p=0&r=3949b73b6c3eede348affb67103c0e94",
        "image": "https://image-cdn.nct.vn/song/2024/12/19/1/f/1/d/1734593834817_300.jpg"
      },
      {
        "key": "KooE2FMOwbn3",
        "title": "Khát Vọng Là Người Việt",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "Đức Phúc",
          "ERIK",
          "Anh Tú Atus",
          "Anh Tú",
          "Phạm Đình Thái Ngân",
          "Ali Hoàng Dương",
          "Phạm Anh Duy",
          "CAPTAIN BOY",
          "Quân A.P",
          "Dương Domic"
        ],
        "duration": 268,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio289/KhatVongLaNguoiVietFeatDucPhucErikAnhTuAtusAnhTuPhamDinhThaiNganAliHoangDuongPhamAnhDuyCaptainQuanApDuongDomic-ANHTRAISAYHI-17046835.mp3?st=Sm1JuArVSIZ2_1jgAnIHsg&e=1794577141&a=0&p=0&r=86e17bfb254151ef61097b8ef3c5ceac",
        "image": "https://image-cdn.nct.vn/song/2024/12/18/8/2/9/3/1734532348780_300.jpg"
      },
      {
        "key": "KMbfokbx61ek",
        "title": "QUIT VẪN LIT",
        "artists": [
          "RAP VIỆT",
          "Nhật Hoàng",
          "Coldzy",
          "V#",
          "ICY FAMOU$",
          "Willistic",
          "LOWER"
        ],
        "duration": 382,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio289/QuitVanLitFeatNhatHoangColdzyVIcyFamouWillisticLower-RAPVIET-17046839.mp3?st=9XI6qRlAtrYVVGbYx9oLbg&e=1794662778&a=0&p=0&r=d657e76982a206b14c514f9f4e22cf7e",
        "image": "https://image-cdn.nct.vn/song/2024/12/18/8/2/9/3/1734532353151_300.jpg"
      },
      {
        "key": "HhTZjl9x7wc2",
        "title": "NÓI LÀ LÀM",
        "artists": [
          "RAP VIỆT",
          "Karik",
          "DANMY",
          "Mason Nguyen"
        ],
        "duration": 237,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio287/NoiLaLamFeatKarikDanmyMasonNguyen-RAPVIET-17017659.mp3?st=cxxnXIgfmN7DKNXa94Rv9Q&e=1794662778&a=0&p=0&r=d657e76982a206b14c514f9f4e22cf7e",
        "image": "https://image-cdn.nct.vn/song/2024/12/14/c/b/4/0/1734146738611_300.jpg"
      },
      {
        "key": "JA1ckllMIXdR",
        "title": "ANH TRAI HIP HOP",
        "artists": [
          "RAP VIỆT",
          "B Ray",
          "Hustlang Robber",
          "GILL"
        ],
        "duration": 258,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio287/AnhTraiHipHopFeatBRayHustlangRobberGill-RAPVIET-17017658.mp3?st=nkgyQWTtrNkcuNZAnfOzeQ&e=1794662778&a=0&p=0&r=d657e76982a206b14c514f9f4e22cf7e",
        "image": "https://image-cdn.nct.vn/song/2024/12/14/c/b/4/0/1734146738611_300.jpg"
      },
      {
        "key": "WQUuToCAoX3j",
        "title": "SĂN",
        "artists": [
          "RAP VIỆT",
          "Suboi",
          "Saabirose"
        ],
        "duration": 247,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio287/SanFeatSuboiSaabirose-RAPVIET-17017657.mp3?st=4aC73Hfmgt8trAW2YfRoZg&e=1794662778&a=0&p=0&r=d657e76982a206b14c514f9f4e22cf7e",
        "image": "https://image-cdn.nct.vn/song/2024/12/14/c/b/4/0/1734146738611_300.jpg"
      },
      {
        "key": "ptA9MfYrULQa",
        "title": "ALL MY LIFE",
        "artists": [
          "RAP VIỆT",
          "Thai VG",
          "MANBO",
          "Lâm Bảo Ngọc"
        ],
        "duration": 234,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio287/AllMyLifeFeatThaiVgManboLamBaoNgoc-RAPVIET-17017656.mp3?st=uwLoN7BylMeonxsgDE4Xeg&e=1794662778&a=0&p=0&r=d657e76982a206b14c514f9f4e22cf7e",
        "image": "https://image-cdn.nct.vn/song/2024/12/14/c/b/4/0/1734146738611_300.jpg"
      },
      {
        "key": "jKLVjG2Aynhy",
        "title": "CU CON",
        "artists": [
          "RAP VIỆT",
          "JustaTee",
          "CoolKid"
        ],
        "duration": 195,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio287/CuConFeatJustateeCoolkid-RAPVIET-17017655.mp3?st=PyQsAdbtalWuaGFRWHtiIg&e=1794662778&a=0&p=0&r=d657e76982a206b14c514f9f4e22cf7e",
        "image": "https://image-cdn.nct.vn/song/2024/12/14/c/b/4/0/1734146738611_300.jpg"
      },
      {
        "key": "pmQn3ow5zzIS",
        "title": "KIỂU NÓ PHẢI THẾ",
        "artists": [
          "RAP VIỆT",
          "BigDaddy",
          "7dnight"
        ],
        "duration": 218,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio287/KieuNoPhaiTheFeatBigdaddy7dnight-RAPVIET-17017654.mp3?st=x39CJCSJ4TXiaL6snfGSDw&e=1794662778&a=0&p=0&r=d657e76982a206b14c514f9f4e22cf7e",
        "image": "https://image-cdn.nct.vn/song/2024/12/14/c/b/4/0/1734146738611_300.jpg"
      },
      {
        "key": "nHigLNMdy8H1",
        "title": "CHỜ MỘT NGƯỜI",
        "artists": [
          "RAP VIỆT",
          "GILL",
          "CAPTAIN BOY"
        ],
        "duration": 259,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NCTSong/2412/34/cc/avr6jwoq6l.mp3?st=vMnuhEQz_JzWdwf6gh4e9w&e=1794662764&a=0&p=0&r=bec13978d2f826b037fc5399e4ef619f",
        "image": "https://image-cdn.nct.vn/song/2024/12/06/f/5/4/5/1733496592290_300.jpg"
      },
      {
        "key": "IQeZPkvw0YgV",
        "title": "HIGH TOWN",
        "artists": [
          "RAP VIỆT",
          "DANMY"
        ],
        "duration": 200,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio286/HighTownFeatDanmy-RAPVIET-16938785.mp3?st=aVSAeZLMmLVt8bYVMHGcFw&e=1794662778&a=0&p=0&r=d657e76982a206b14c514f9f4e22cf7e",
        "image": "https://image-cdn.nct.vn/song/2024/12/06/f/5/4/5/1733496592290_300.jpg"
      },
      {
        "key": "CyLKD1v4vbsG",
        "title": "HUSTLANG ALL DAY",
        "artists": [
          "RAP VIỆT",
          "Hustlang Robber"
        ],
        "duration": 271,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio286/HustlangOnDayFeatHustlangRobber-RAPVIET-16938782.mp3?st=pRGhfFxfQ3v2NSoSbq6_eA&e=1794662778&a=0&p=0&r=d657e76982a206b14c514f9f4e22cf7e",
        "image": "https://image-cdn.nct.vn/song/2024/12/06/f/5/4/5/1733496592290_300.jpg"
      },
      {
        "key": "3fhDTWJUR5W5",
        "title": "SAO",
        "artists": [
          "RAP VIỆT",
          "Saabirose"
        ],
        "duration": 195,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio286/SaoFeatSaabirose-RAPVIET-16938783.mp3?st=Yz8vqk6dHG4jQHFXjPp8rA&e=1794662778&a=0&p=0&r=d657e76982a206b14c514f9f4e22cf7e",
        "image": "https://image-cdn.nct.vn/song/2024/12/06/f/5/4/5/1733496592290_300.jpg"
      },
      {
        "key": "GURULCJ0gwqE",
        "title": "TRÁCH NHIỆM",
        "artists": [
          "RAP VIỆT",
          "MANBO",
          "Phạm Anh Duy"
        ],
        "duration": 212,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio286/TrachNhiemFeatManboPhamAnhDuy-RAPVIET-16938781.mp3?st=SG0GdSZXH_9S9vWrcCJGHA&e=1794662778&a=0&p=0&r=d657e76982a206b14c514f9f4e22cf7e",
        "image": "https://image-cdn.nct.vn/song/2024/12/06/f/5/4/5/1733496592290_300.jpg"
      },
      {
        "key": "nO36IF5UuseB",
        "title": "HƠI BỊ NGHỆ",
        "artists": [
          "RAP VIỆT",
          "7dnight"
        ],
        "duration": 181,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio286/HoiBiNgheFeat7dnight-RAPVIET-16938779.mp3?st=gB2cMMv6A2H9gkDbG_Vu6g&e=1794662778&a=0&p=0&r=d657e76982a206b14c514f9f4e22cf7e",
        "image": "https://image-cdn.nct.vn/song/2024/12/06/f/5/4/5/1733496592290_300.jpg"
      },
      {
        "key": "jpT6LXn2vpc5",
        "title": "IDOL HÀN QUỐC",
        "artists": [
          "RAP VIỆT",
          "CoolKid"
        ],
        "duration": 196,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/Warner_Audio286/IdolHanQuocFeatCoolkid-RAPVIET-16938778.mp3?st=cZjHFgSiEis-0VsQMrCZlQ&e=1794662778&a=0&p=0&r=d657e76982a206b14c514f9f4e22cf7e",
        "image": "https://image-cdn.nct.vn/song/2024/12/06/f/5/4/5/1733496592290_300.jpg"
      }
    ]
  },
  {
    "id": "playlist-party-dance-remix",
    "name": "🔥 BXH Remix, EDM & Party Quẩy Hết Mình",
    "description": "Bảng xếp hạng 100 bản Remix Việt, EDM Festival, Dance & Vinahouse tiết tấu mạnh, khuấy động không khí vui vẻ suốt cả ngày. Tuyệt đối không chứa nhạc buồn hay lofi.",
    "createdAt": "2026-12-14T12:40:17.535Z",
    "version": "2.6.0",
    "songs": [
      {
        "key": "FY0A6ONtGfXn",
        "title": "Chạy Khỏi Thế Giới Này (Cukak Remix)",
        "artists": [
          "Da LAB",
          "Phương Ly"
        ],
        "duration": 294,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2023/ChayKhoiTheGioiNayCukakRemix-DaLABPhuongLy-7583822.mp3?st=f2gvYkLF2OQhXUyIjL1jzw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2022/07/06/5/e/b/8/1657077703565_300.jpg"
      },
      {
        "key": "iBZzLiPGcKPo",
        "title": "Ngây Thơ (Phong Max Remix)",
        "artists": [
          "Tăng Duy Tân"
        ],
        "duration": 268,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui1004/NgayThoPhongMaxRemix-TangDuyTan-6689614.mp3?st=Iaf3kOvZXIoFe_Ktgv4f5A&e=1794568319&a=8&p=0&r=763a6e71-413f-4016-ab1e-6a274444200a",
        "image": "https://image-cdn.nct.vn/song/2020/09/29/a/a/f/c/1601351809763_300.jpg"
      },
      {
        "key": "Mrg5s5IfnvUx",
        "title": "Lời Đường Mật (Remix)",
        "artists": [
          "Lyly",
          "HIEUTHUHAI"
        ],
        "duration": 276,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui1008/LoiDuongMatRemix-LylyHIEUTHUHAI-6859730.mp3?st=7GVEWp5vB0ZW8AuWDhmfgg&e=1794568319&a=8&p=0&r=763a6e71-413f-4016-ab1e-6a274444200a",
        "image": "https://image-cdn.nct.vn/song/2020/12/03/6/a/a/3/1606987904645_300.jpg"
      },
      {
        "key": "Y8QG9DPHDL8Q",
        "title": "Gác Lại Âu Lo (Zang Remix)",
        "artists": [
          "Da LAB",
          "Miu Lê"
        ],
        "duration": 303,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui1025/GacLaiAuLoZangRemix-DaLABMiuLemZang-7128522.mp3?st=8bClYwTlYqQoqj0t8bZ2hg&e=1794568319&a=8&p=0&r=763a6e71-413f-4016-ab1e-6a274444200a",
        "image": "https://image-cdn.nct.vn/song/2022/01/24/9/2/a/5/1642993669063_300.jpg"
      },
      {
        "key": "BH6deqdygD7W",
        "title": "CILU (Cukak Remix)",
        "artists": [
          "JGKiD",
          "MPaKK"
        ],
        "duration": 196,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui1009/CiluCukakRemix-JGKiDDaLABMPaKKDaLAB-6892644.mp3?st=gYK27grx45pZ91rSF0VFng&e=1794568319&a=8&p=0&r=763a6e71-413f-4016-ab1e-6a274444200a",
        "image": "https://image-cdn.nct.vn/song/2020/12/21/3/6/0/f/1608520166336_300.jpg"
      },
      {
        "key": "KMJzsE6qOb08",
        "title": "Baby I'm Good (Jsdrmns Remix)",
        "artists": [
          "Kim Chi Sun",
          "Jsdrmns"
        ],
        "duration": 263,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui999/BabyImGoodJsdrmnsRemix-KimChiSunJsdrmns-6287534.mp3?st=7z1W1QDaNo4swIQi0tBM5A&e=1794568319&a=8&p=0&r=763a6e71-413f-4016-ab1e-6a274444200a",
        "image": "https://image-cdn.nct.vn/song/2020/05/29/a/7/1/5/1590735656391_300.jpg"
      },
      {
        "key": "NS7ZYnoMCMYJ",
        "title": "Ngọt (Heineken Remix)",
        "artists": [
          "Quang Minh",
          "Hugo"
        ],
        "duration": 319,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui1014/NgotHeinekenRemix-QuangMinhHugoVietNam-7006286.mp3?st=Qsq6O1P6pQJKn1PQJQIVYA&e=1794568319&a=8&p=0&r=763a6e71-413f-4016-ab1e-6a274444200a",
        "image": "https://image-cdn.nct.vn/song/2021/04/19/d/1/f/1/1618785328232_300.jpg"
      },
      {
        "key": "22uCRf2qIOLP",
        "title": "Đánh Thức Giấc Mơ (Remix Version)",
        "artists": [
          "Hàn Trương",
          "JungLy"
        ],
        "duration": 185,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui1000/DanhThucGiacMoRemixVersion-HanTruongJungLy-6317034.mp3?st=9_vtcHX1rx8YNp7eWi_d2Q&e=1794568319&a=8&p=0&r=763a6e71-413f-4016-ab1e-6a274444200a",
        "image": "https://image-cdn.nct.vn/song/2020/06/30/1/1/b/4/1593510048621_300.jpg"
      },
      {
        "key": "UAXoY85t8dIP",
        "title": "Tiểu Thuyết Tình Yêu 2026 (Eopixi Remix)",
        "artists": [
          "Freaky",
          "Hành Or",
          "Pinny",
          "Eopixi"
        ],
        "duration": 284,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2609/ae/9e/yp7531jjah.mp3?st=2u4n7LuBChuxkyQ4SkMN9g&e=1794577139&a=0&p=0&r=e9d640806fdc94face6305b502720edc",
        "image": "https://image-cdn.nct.vn/song/2026/09/07/a/d/d/5/1788775402227_300.jpg"
      },
      {
        "key": "XVytLuB4Xs2D",
        "title": "Đến Đây Thôi",
        "artists": [
          "Xuân Nghi"
        ],
        "duration": 170,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/3a/11/z2qrw45fjt.mp3?st=HxmBt6pi5VtaJdt5njcyMg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/13/e/f/c/c/1783926935987_300.jpg"
      },
      {
        "key": "qiOTLNBzzLmd",
        "title": "Đợi Bàn",
        "artists": [
          "Xuân Nghi",
          "Phạm Quỳnh Anh",
          "Ngọc Thanh Tâm",
          "Kiều Anh",
          "Hoàng Yến Chibi"
        ],
        "duration": 198,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/56/e8/wc9d5d9z3d.mp3?st=rQUJfu9U3mTnsjtYVE_How&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/13/e/f/c/c/1783926951399_300.jpg"
      },
      {
        "key": "9JZCXfCOfx5c",
        "title": "I'm Not OK",
        "artists": [
          "Xuân Nghi",
          "CHARLES."
        ],
        "duration": 202,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/2a/37/u3sphyexaj.mp3?st=WLmko1rVf6x0oxl9NbYXDg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/09/2/b/3/d/1783570767132_300.jpg"
      },
      {
        "key": "Z0nggETbKCn5",
        "title": "Rơi Vào Tình Yêu",
        "artists": [
          "Anh Trai Vượt Ngàn Chông Gai",
          "Thái Lê Minh Hiếu"
        ],
        "duration": 152,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/17/5c/mmfzov2h5k.mp3?st=sa9DvbNfkkvvCPQ2fSGnnQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/03/I/P/r/Z/1783055620241_300.jpg"
      },
      {
        "key": "lgynBDS55GM1",
        "title": "Ngay Và Luôn",
        "artists": [
          "UPRIZE"
        ],
        "duration": 167,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/09/bd/pj8zi54i8n.mp3?st=U4SbweWqYlonBoHpBdG9sQ&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/02/6/5/Q/e/1782963455858_300.jpg"
      },
      {
        "key": "fobqBN5fB9kU",
        "title": "Decision",
        "artists": [
          "Xuân Nghi"
        ],
        "duration": 224,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2606/12/36/ot7ygz5feo.mp3?st=2QEhklvwxetu0GbQ1n3u-w&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/06/26/c/4/1/7/1782457634138_300.jpg"
      },
      {
        "key": "oUgomAo3Hons",
        "title": "Rắc Rối",
        "artists": [
          "Anh Trai Vượt Ngàn Chông Gai",
          "Hồ Đông Quan"
        ],
        "duration": 144,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/dc/78/iho2uv28ks.mp3?st=fVLuq4HRsl_e3dpabRvmQA&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/07/06/r/k/0/J/1783310063643_300.jpg"
      },
      {
        "key": "FIKoWdW3weZ8",
        "title": "UMBALA",
        "artists": [
          "UPRIZE"
        ],
        "duration": 210,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/56/6d/tkib15rfrl.mp3?st=andKKe4XbiGJW2TCY9GHtw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/06/26/c/v/q/D/1782409127876_300.jpg"
      },
      {
        "key": "RYmXZWIClYO9",
        "title": "crazy, stupid, love",
        "artists": [
          "UPRIZE"
        ],
        "duration": 173,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/21/fd/ifmra0gv7w.mp3?st=ICCuaf0lCL8PHghNf-R7-w&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/06/26/c/v/q/D/1782409127876_300.jpg"
      },
      {
        "key": "Wrm63MgYSMY6",
        "title": "EXposure",
        "artists": [
          "UPRIZE"
        ],
        "duration": 185,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/60/2c/fx28i9cah9.mp3?st=vA30tLUJBUE8OSkzSAXsdg&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/06/26/c/v/q/D/1782409127876_300.jpg"
      },
      {
        "key": "hi6DYIJslIVH",
        "title": "Hỏa Tâm",
        "artists": [
          "Anh Trai Vượt Ngàn Chông Gai",
          "34 Anh Tài"
        ],
        "duration": 263,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2606/02/85/twryp4ekz8.mp3?st=9fFjhK8ifQnc0kzJXWj2WA&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/06/24/1/e/I/E/1782278610880_300.jpg"
      },
      {
        "key": "ivE0J2fleWFM",
        "title": "chính là cảm giác này",
        "artists": [
          "UPRIZE"
        ],
        "duration": 217,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2607/fb/3f/0uai2uay17.mp3?st=ZpZ5VwT73h_-BGnUPArjjw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/05/15/G/w/5/z/1778841786575_300.jpg"
      },
      {
        "key": "Y0McPjTTJYdQ",
        "title": "có lẽ",
        "artists": [
          "SWAN",
          "Minh Tốc & Lam"
        ],
        "duration": 208,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2604/da/cb/jkidd4cu4o.mp3?st=PYWj3tYrYFdFmlolcYJ1Ww&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/04/22/H/k/R/9/1776849875552_300.jpg"
      },
      {
        "key": "nDmQ9wPk4jYK",
        "title": "Ngày Đẹp Trời Mà Em Không Tới",
        "artists": [
          "Hồ Đông Quan"
        ],
        "duration": 204,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2603/48/1d/h6el36x39a.mp3?st=HcH1XYUhyeYPJYBG8akcGg&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/04/07/U/X/a/y/1775570140795_300.jpg"
      },
      {
        "key": "mErSry4zLTp5",
        "title": "Girl Phố",
        "artists": [
          "Quỳnh Anh Shyn"
        ],
        "duration": 180,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/GirlPho-QuynhAnhShyn-41187002.mp3?st=XMDqcxlcrAtoF4scdGVHNg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/03/26/3/5/0/1/1774540795067_300.jpg"
      },
      {
        "key": "KdSEcV3YJ9lp",
        "title": "Bfriend (bé iu của anh)",
        "artists": [
          "Hằng ssi",
          "Aries tis"
        ],
        "duration": 173,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/BfriendbeIuCuaAnh-HangssiAriestis-41056028.mp3?st=CaM_B7bav5Cr8YFGjrxXxA&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/03/16/7/c/1/b/1773647940796_300.jpg"
      },
      {
        "key": "1eIkIbj0oyze",
        "title": "có lẽ",
        "artists": [
          "SWAN"
        ],
        "duration": 208,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2605/e5/00/tn23xlw3c0.mp3?st=6sqAtT67qKeNqU0TUpJghQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/03/13/J/q/A/s/1773372891401_300.jpg"
      },
      {
        "key": "Z64ZfrCjszUF",
        "title": "Ta có nhau rồi",
        "artists": [
          "VDT",
          "Bảo Hân"
        ],
        "duration": 220,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/TaCoNhauRoi-VDTBaoHan-40974762.mp3?st=RcPEP1dqbjdyMEwVnK9n4Q&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/03/09/6/a/4/4/1773044653248_300.jpg"
      },
      {
        "key": "jTS7xUvrqAX6",
        "title": "THUNDER",
        "artists": [
          "UPRIZE"
        ],
        "duration": 205,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2602/31/c9/weiz7dlive.mp3?st=rJnkXwzZtpejGR6qw_AG7Q&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/02/27/P/F/S/F/1772187508325_300.jpg"
      },
      {
        "key": "VLAGE4PTnXZa",
        "title": "SI EM",
        "artists": [
          "Thanh Tú"
        ],
        "duration": 201,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/SIEM-ThanhTu-40641923.mp3?st=euQf-7vzC0iqTojyJPhO5A&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/02/10/6/a/c/6/1770715705598_300.jpg"
      },
      {
        "key": "08DKRPTs9jKX",
        "title": "Giá Lúc Đó",
        "artists": [
          "Kiên Doãn"
        ],
        "duration": 133,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/GiaLucDo-KienDoan-40460779.mp3?st=yM-Y9l8_0U8zXoFNbLyx4A&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/01/29/6/f/c/f/1769683923973_300.jpg"
      },
      {
        "key": "Oe6uuDkWiBy6",
        "title": "Chỉ Là Cho Vui Mồm",
        "artists": [
          "Trungg I.U",
          "boum"
        ],
        "duration": 169,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/ChiLaChoVuiMom-TrunggIUboum-40451996.mp3?st=FUEOpdS4BNFiP82N0sSJyQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/01/29/6/f/c/f/1769659991189_300.jpg"
      },
      {
        "key": "gIJyaTpn1Nnm",
        "title": "TEMPLE",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "BEX",
          "WONBI",
          "PN",
          "O.D",
          "Lâm Anh",
          "Thái Lê Minh Hiếu",
          "LEON",
          "DYLAN"
        ],
        "duration": 213,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2601/55/10/uxc9n8qrna.mp3?st=aasWoZHnMSYolHJVhQimhw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/01/09/F/c/l/u/1767962670495_300.jpg"
      },
      {
        "key": "oKzPuAEgTz1h",
        "title": "Yêu Đi",
        "artists": [
          "Mabel",
          "ICY RIX"
        ],
        "duration": 147,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/YeuDi-MabelVietNamICYRIX-40062608.mp3?st=2icpt_0SeYuQ68N63PV9Rg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2026/01/09/7/1/7/6/1767948355542_300.jpg"
      },
      {
        "key": "bIuRf6GR9Nid",
        "title": "Tết Đong Đầy 5 (Remix)",
        "artists": [
          "KHOA",
          "Freaky"
        ],
        "duration": 164,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/TetDongDay5Remix-KHOATreFreaky-40087480.mp3?st=cg0G1nGubZ84-ffjtijH7w&e=1794577139&a=0&p=0&r=e9d640806fdc94face6305b502720edc",
        "image": "https://image-cdn.nct.vn/song/2026/01/12/4/d/5/5/1768213763086_300.jpg"
      },
      {
        "key": "w9GeolNHx1FR",
        "title": "VÀNG (Pom Pom remix)",
        "artists": [
          "Rich Choi",
          "Pom Pom"
        ],
        "duration": 351,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/VANGPomPomRemix-RichChoiPomPomVietNam-39996260.mp3?st=0UeSHJPr85iUxBWNTI0E9w&e=1794577147&a=0&p=0&r=fbc3c0bc52090968820c6cdc293bfb9a",
        "image": "https://image-cdn.nct.vn/song/2026/01/05/e/7/e/a/1767590077667_300.jpg"
      },
      {
        "key": "zsouw4byMWGx",
        "title": "Đan Vào Nhau Một Lát",
        "artists": [
          "(S)TRONG"
        ],
        "duration": 155,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/DanVaoNhauMotLat-STRONG-39948616.mp3?st=DFMyo5Zif0QuG4tydc8w2Q&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/29/2/a/9/8/1766991970392_300.jpg"
      },
      {
        "key": "Co4NslS5s1If",
        "title": "MẤT TRÍ NHỚ TẠM THỜI",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "BEX",
          "WONBI",
          "PN",
          "O.D",
          "Lâm Anh",
          "Thái Lê Minh Hiếu",
          "LEON",
          "DYLAN"
        ],
        "duration": 198,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/db/28/myurshr9ej.mp3?st=u9Vp4GYeyXsIw6T4ICno0w&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/26/E/C/5/e/1766726595643_300.jpg"
      },
      {
        "key": "zb1Pzvii73im",
        "title": "BẬN TÂM",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "LAVM"
        ],
        "duration": 241,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/59/59/3qvzwcvomj.mp3?st=1Ip29EiivO27tRbANJ2PWA&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/16/Z/F/P/C/1765858524158_300.jpg"
      },
      {
        "key": "cR5LoawvLAr5",
        "title": "ALL EYES ON US (REMIX)",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "BigDaddy",
          "OgeNus",
          "B Ray",
          "Phúc Du",
          "Hustlang Robber",
          "RIO",
          "Khoi Vu",
          "Lohan",
          "Bùi Duy Ngọc",
          "DILLAN",
          "Ryn Lee",
          "Hải Nam",
          "Jaysonlei",
          "CODYNAMVO",
          "Phạm Đình Thái Ngân",
          "Karik",
          "Vũ Cát Tường",
          "GILL",
          "Tez",
          "buitruonglinh",
          "Otis",
          "Negav",
          "Mason Nguyen",
          "Sơn.K",
          "CONGB",
          "Jey B",
          "Ngô Kiến Huy",
          "VƯƠNG BÌNH",
          "Nhâm Phương Nam",
          "Đỗ Nam Sơn"
        ],
        "duration": 192,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2512/29/a4/sclk5c7ll0.mp3?st=t8mRWnBieVezcWmBtdqTzw&e=1794577137&a=0&p=0&r=6e33b92896ab3191d9175465972f8ce6",
        "image": "https://image-cdn.nct.vn/song/2025/12/20/G/Q/a/0/1766242406791_300.jpg"
      },
      {
        "key": "BqqqXjrndL8F",
        "title": "LEMONADE",
        "artists": [
          "Don Raemo"
        ],
        "duration": 226,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/LEMONADE-DonRaemo-39820077.mp3?st=ujzOs21V0fg2XsKVBtOwbg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/18/f/6/c/0/1766036778226_300.jpg"
      },
      {
        "key": "B6RS3zwR8Q56",
        "title": "too late (extended version)",
        "artists": [
          "MiQ",
          "Dusky",
          "GUrbane"
        ],
        "duration": 157,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/TooLatefeatGUrbane-MiQVietNamDuskyVietNamGUrbane-39717321.mp3?st=Np2q8vF2m-ex6CVTb31v0g&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/11/d/b/d/8/1765422723563_300.jpg"
      },
      {
        "key": "oJBJw8ApCzc3",
        "title": "Money Dance",
        "artists": [
          "Vampera",
          "Dravia",
          "Yvez Lucix"
        ],
        "duration": 202,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/MoneyDance-VamperaVietNamDraviaVietNam-39719561.mp3?st=HoXgkTVxmMgOofqXOKia_g&e=1794662781&a=0&p=0&r=46cf0f3efbb722452b75be57348d9317",
        "image": "https://image-cdn.nct.vn/song/2025/12/11/d/b/d/8/1765440858042_300.jpg"
      },
      {
        "key": "Spiv84rJKKbb",
        "title": "Nơi Bắt Đầu",
        "artists": [
          "Pixel Neko",
          "Cầm"
        ],
        "duration": 164,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/NoiBatDauftCam-PixelNekoCam-39735079.mp3?st=Cws3XIGbEGnuLb0QBrWx6A&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/12/a/2/6/2/1765530010086_300.jpg"
      },
      {
        "key": "oIzSLwq7zFe3",
        "title": "WDYS",
        "artists": [
          "Pixel Neko",
          "Rhosy"
        ],
        "duration": 185,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/WDYSftRhosy-PixelNekoRhosy-39735751.mp3?st=BGxdgju4OAixBkPHQ1yfpw&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/12/12/a/2/6/2/1765531468395_300.jpg"
      },
      {
        "key": "445mW7IuKxZw",
        "title": "ÚM BA LA",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "DYLAN",
          "O.D",
          "LAVM",
          "PN",
          "LEON",
          "WONBI",
          "Thái Lê Minh Hiếu",
          "BEX",
          "SWAN",
          "Hồ Đông Quan"
        ],
        "duration": 213,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/05/d3/ky3p6zr1xa.mp3?st=KIASZ8t-osut7MHRVbHEYQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/11/27/0/E/t/G/1764234728112_300.jpg"
      },
      {
        "key": "lLMlw6FsQ0Sh",
        "title": "Xóa",
        "artists": [
          "Pixel Neko",
          "Pay"
        ],
        "duration": 155,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/Xoa-PixelNekoPayQuynhThy-39558549.mp3?st=qHNVMpVHVeJOiVsMqX87xw&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/11/27/f/f/e/2/1764221289092_300.jpg"
      },
      {
        "key": "6cwRB2BhzeZN",
        "title": "TAKE U HOME TONIGHT",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "DYLAN",
          "O.D",
          "LAVM",
          "PN",
          "LEON",
          "WONBI",
          "Thái Lê Minh Hiếu",
          "BEX"
        ],
        "duration": 208,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/25/bc/i6s1imh838.mp3?st=ZlLKLPGvYmM3DDmye3kDUg&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/11/21/x/S/U/N/1763704546120_300.jpg"
      },
      {
        "key": "oZMMMQBAL0Z3",
        "title": "Mar & Venus (Remix)",
        "artists": [
          "Hustlang Robber"
        ],
        "duration": 215,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/MarVenusRemix-HustlangRobber-39448519.mp3?st=PBc2bP6Oz6gHOR32rnZBfQ&e=1794577147&a=0&p=0&r=fbc3c0bc52090968820c6cdc293bfb9a",
        "image": "https://image-cdn.nct.vn/song/2025/11/18/e/0/8/c/1763458747235_300.jpg"
      },
      {
        "key": "RFLY0OWbryGX",
        "title": "GƯƠNG VỠ LÀM LÀNH",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "BEX",
          "Hồ Đông Quan",
          "SWAN",
          "DYLAN",
          "LAVM",
          "WONBI",
          "minhtin",
          "Thái Lê Minh Hiếu"
        ],
        "duration": 188,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/29/54/xlcxpig4rm.mp3?st=WDJRoVh1pQl18yhKfpWFeQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/11/14/A/T/F/H/1763131944088_300.jpg"
      },
      {
        "key": "ljxRTVWmdNfT",
        "title": "CŨNG MAY LÀ Ế",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "B Ray",
          "Karik",
          "CODYNAMVO",
          "GILL",
          "Ryn Lee"
        ],
        "duration": 222,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/98/f0/z0qdlvettt.mp3?st=ZS_x9AjK-SxNTLqSdJxj7A&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/11/17/Y/f/D/T/1763353192712_300.jpg"
      },
      {
        "key": "vdXhGFEWSIMh",
        "title": "ĐOẠN KỊCH CÂM",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "CONGB",
          "Negav",
          "B Ray",
          "CODYNAMVO",
          "Phạm Đình Thái Ngân",
          "Mỹ Mỹ"
        ],
        "duration": 241,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/f4/eb/5yhdkqr2nz.mp3?st=FadsrrYOt47Uwhxcm73Igg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/11/03/D/2/u/R/1762160793118_300.jpg"
      },
      {
        "key": "qWmc2x35NHEk",
        "title": "MAKE UP",
        "artists": [
          "ANH TRAI \"SAY HI\"",
          "DILLAN",
          "buitruonglinh",
          "Đỗ Nam Sơn",
          "Lohan",
          "Ryn Lee",
          "Bảo Thy"
        ],
        "duration": 258,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2511/d3/53/eahs42sipx.mp3?st=SW5J3_YcUdD6H-ia5-cJ3A&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/11/03/D/2/u/R/1762160793118_300.jpg"
      },
      {
        "key": "nu6RaDK9Eak7",
        "title": "TAKE A SHOT",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "BEX",
          "WONBI",
          "minhtin",
          "PN",
          "LEON",
          "DYLAN",
          "Hồ Đông Quan",
          "O.D",
          "LAVM",
          "SWAN",
          "Thái Lê Minh Hiếu"
        ],
        "duration": 190,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2510/52/43/iw5jfsrq7s.mp3?st=2e6wlErpRlUumx0X9WACMQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/10/14/E/s/D/Q/1760437066968_300.jpg"
      },
      {
        "key": "Yb0HQ2NRAwth",
        "title": "VACATION",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "Hồ Đông Quan",
          "SWAN",
          "O.D",
          "LAVM"
        ],
        "duration": 191,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2509/ba/44/y19ms6nw6y.mp3?st=O_eNyvn-QCf1St5q-vafZg&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/09/30/c/9/e/l/1759218965757_300.jpg"
      },
      {
        "key": "0lPagHRpjRBF",
        "title": "EXPOSURE",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "BEX",
          "WONBI",
          "LEON",
          "DYLAN",
          "minhtin",
          "PN"
        ],
        "duration": 182,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2509/c6/73/wojuczjam9.mp3?st=5dPxtRCKpK7uTU38Gu69zQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/10/03/q/n/c/n/1759476500771_300.jpg"
      },
      {
        "key": "j2x7DceziObK",
        "title": "Tùng Zin Zin",
        "artists": [
          "Kafkaf",
          "Hằng ssi",
          "Aries tis"
        ],
        "duration": 170,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/TungZinZin-KafkafHangssiAriestis-38721452.mp3?st=_pNeH-Pf3XAuUlAZ0EcXpw&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/09/25/f/2/d/6/1758785635644_300.jpg"
      },
      {
        "key": "5KKSuQGSFvTF",
        "title": "Kết!",
        "artists": [
          "Pink Frog",
          "Hào",
          "Mạnh Ninh"
        ],
        "duration": 190,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/Ket-PinkFrogHaoManhNinh-38690504.mp3?st=xa9nSS5cQb0IR0YBgG_udg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/09/23/d/3/0/5/1758616553322_300.jpg"
      },
      {
        "key": "9s2MMlYwb3Ux",
        "title": "Hát với tôi",
        "artists": [
          "Pink Frog",
          "Hào",
          "Huy Đẹp Trai"
        ],
        "duration": 214,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/HatVoiToi-PinkFrogHaoHuyDepTrai-38690453.mp3?st=SywMkzI1Ha5TX2XY15wmmQ&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/09/23/d/3/0/5/1758616400255_300.jpg"
      },
      {
        "key": "p36M0nuVmR9Z",
        "title": "Ghét Nhau Thêm",
        "artists": [
          "DJ Tít"
        ],
        "duration": 179,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/GhetNhauThem-DJTit-38722416.mp3?st=ArjqFa5qYDx2NUlTbCye_g&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/09/25/f/2/d/6/1758791814871_300.jpg"
      },
      {
        "key": "LVHXuUZMeBEK",
        "title": "SHOW ME",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "Đông Quan",
          "BEX",
          "WONBI",
          "Minh Hiếu",
          "SWAN",
          "Hoàng Long",
          "DYLAN",
          "minhtin",
          "Đức Duy",
          "Lâm Anh",
          "PN"
        ],
        "duration": 225,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2509/98/c3/3vah0ebtux.mp3?st=7aiv_cC5eksRoa2kIcEwVQ&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/09/17/u/v/t/l/1758100141398_300.jpg"
      },
      {
        "key": "B3EKeSSon6So",
        "title": "She Said She Wanna Go (REMIX)",
        "artists": [
          "Lil Liem",
          "brook"
        ],
        "duration": 134,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/SheSaidSheWannaGoREMIX-LilLiemkidsaibrookVietNam-38503314.mp3?st=WCryurrFCm1OUmWLJZsJLA&e=1794577147&a=0&p=0&r=fbc3c0bc52090968820c6cdc293bfb9a",
        "image": "https://image-cdn.nct.vn/song/2025/09/10/2/f/6/0/1757492833616_300.jpg"
      },
      {
        "key": "0xfmXrPXLLqm",
        "title": "LAMMOM",
        "artists": [
          "LAMOON",
          "JustaTee"
        ],
        "duration": 240,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/LAMMOM-LAMOONJustaTee-38289124.mp3?st=Ry7dy3GvGlqoGXZ8oVMdpw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/08/28/a/8/1/2/1756373711209_300.jpg"
      },
      {
        "key": "q8SklmjW6OZD",
        "title": "Notice Me",
        "artists": [
          "LAMOON"
        ],
        "duration": 150,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2509/9a/3b/gz6ctppr9q.mp3?st=D5ltUuFjUW8IGyhzJtxoJQ&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/08/28/a/8/1/2/1756372935184_300.jpg"
      },
      {
        "key": "UHcetfIoDMVA",
        "title": "Trời Nồm",
        "artists": [
          "LAMOON"
        ],
        "duration": 223,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2509/51/1c/qjdn3n4qi4.mp3?st=Mef_FAeGdDiLNJlztUWm0Q&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/08/28/a/8/1/2/1756373140385_300.jpg"
      },
      {
        "key": "porZF7XUoHf5",
        "title": "Nụ Hôn Dài Thoòng Loòng",
        "artists": [
          "LAMOON"
        ],
        "duration": 160,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2509/c5/8d/q0041gtph1.mp3?st=3iRyCt6SPeLPE-8MfRqw0w&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/08/28/a/8/1/2/1756374141267_300.jpg"
      },
      {
        "key": "CDbWgYBIP0W3",
        "title": "Synth Chúc Nâng Ly",
        "artists": [
          "LAMOON"
        ],
        "duration": 181,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/SynthChucNangLy-LAMOON-38149261.mp3?st=t7GCpOTMB_oQpgVPNaB0KQ&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/08/20/d/6/a/c/1755687383189_300.jpg"
      },
      {
        "key": "OMBOOAkmqQQs",
        "title": "Lại Gần Hôn Anh",
        "artists": [
          "Tr.D"
        ],
        "duration": 188,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/LaiGanHonAnh-TrD-38149001.mp3?st=qgYfCfqN6R4sn96tgLYymQ&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/08/20/d/6/a/c/1755686051911_300.jpg"
      },
      {
        "key": "jP640zaT55Ug",
        "title": "Get Down (Remix)",
        "artists": [
          "Đạt Dope"
        ],
        "duration": 168,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/GetDownRemix-DatDope-38163551.mp3?st=L9OsDxQKP61Kz0Xm-OugLg&e=1794577147&a=0&p=0&r=fbc3c0bc52090968820c6cdc293bfb9a",
        "image": "https://image-cdn.nct.vn/song/2025/08/21/f/d/f/e/1755781826795_300.jpg"
      },
      {
        "key": "GhjCJqbl700Z",
        "title": "VỖ TAY",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Phương Ly"
        ],
        "duration": 241,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2508/61/bf/b6kzt769ea.mp3?st=oPQJF8VH_aaag1XPdiCL1w&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/08/19/p/8/e/b/1755557818393_300.jpg"
      },
      {
        "key": "pMMZVnHpHVJB",
        "title": "Anh Chưa Quên (House Lak)",
        "artists": [
          "Jea Nam"
        ],
        "duration": 270,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2059/AnhChuaQuenHouseLak-JeaNam-38133974.mp3?st=qqYwORdrWM32_hIzlar_CA&e=1794568319&a=8&p=0&r=763a6e71-413f-4016-ab1e-6a274444200a",
        "image": "https://image-cdn.nct.vn/song/2025/08/19/7/3/6/d/1755601282762_300.jpg"
      },
      {
        "key": "b1oUdFyBk8Sp",
        "title": "CÁCH (YÊU ĐÚNG) ĐIỆU",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Bích Phương",
          "Juky San",
          "LAMOON",
          "Mỹ Mỹ",
          "Quỳnh Anh Shyn"
        ],
        "duration": 259,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2508/ab/bd/sqicol0oxo.mp3?st=CEf9fDjv6k7mDl_PlFrDXA&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/08/02/c/a/5/c/1754116077508_300.jpg"
      },
      {
        "key": "LpTb2jrwOvMu",
        "title": "WE LIT THE SHOW",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "Minh Hiếu",
          "BEX",
          "Lâm Anh",
          "LEON",
          "LEZII",
          "SWAN",
          "O.D",
          "PN",
          "Phi Long",
          "Hồ Đông Quan",
          "DYLAN",
          "WONBI",
          "minhtin"
        ],
        "duration": 188,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2507/5d/ca/vyun4que6t.mp3?st=UVwR2K2JLw15D9YULxyo6g&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/07/31/o/B/U/8/1753959247624_300.jpg"
      },
      {
        "key": "ALJhFwSKaOm6",
        "title": "NOT MY FAULT",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Mỹ Mỹ",
          "LyHan",
          "Liu Grace",
          "MAIQUINN"
        ],
        "duration": 245,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2507/a2/55/qy5ps38hfs.mp3?st=cgvZrUh7va1ZpCt_Qrsr9w&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/07/19/0/d/b/6/1752878626972_300.jpg"
      },
      {
        "key": "vsof2Dbnkcis",
        "title": "QUẢ CHÍN QUÁ",
        "artists": [
          "EM XINH \"SAY HI\"",
          "52Hz",
          "Lâm Bảo Ngọc",
          "Pháo",
          "桃子A1J"
        ],
        "duration": 278,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2507/c1/7d/4nd3ryo1e4.mp3?st=j_Y6Hp3A-hz7_A3DGVLyRQ&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/07/19/0/d/b/6/1752878626972_300.jpg"
      },
      {
        "key": "djSI0psIaQZN",
        "title": "EM KHÔNG CÓ ƯA",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Tiên Tiên",
          "Bảo Anh",
          "Ánh Sáng AZA",
          "Saabirose"
        ],
        "duration": 241,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2507/82/11/rm0sydyfl3.mp3?st=yceFbN0uHmJh3nfxCCaJFw&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/07/11/5/d/2/f/1752211873082_300.jpg"
      },
      {
        "key": "p9RWHCldTEya",
        "title": "I'LL BE THERE",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Orange",
          "Phương Mỹ Chi",
          "Han Sara",
          "LAMOON"
        ],
        "duration": 235,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2507/05/dd/8p9gnv55rl.mp3?st=X29eCMIe22qZidgvTyE0Vg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/07/11/5/d/2/f/1752211873082_300.jpg"
      },
      {
        "key": "0ldBa1VMkozH",
        "title": "Điện Cao Thế",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "Lezii",
          "Đông Quan",
          "Văn Tâm",
          "Minh Quân",
          "Hoàng Long",
          "O.D"
        ],
        "duration": 212,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2510/45/90/lwnmt94sg1.mp3?st=u4W0y8sdwFuu8kyD-0b_8w&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/07/11/5/d/2/f/1752201382671_300.jpg"
      },
      {
        "key": "3FwAZw1XiCUb",
        "title": "GEN-ZNIUS (GG)",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "SWAN",
          "minhtin",
          "Văn Khang",
          "Văn Liêm",
          "Thái Lê Minh Hiếu"
        ],
        "duration": 201,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2510/d5/45/szhbcir1if.mp3?st=amsVWYawjE5nXN5JghuHmA&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/07/11/5/d/2/f/1752201267799_300.jpg"
      },
      {
        "key": "p5JIo6qHSteH",
        "title": "VAR",
        "artists": [
          "Show It All Vietnam (Tân Binh Toàn Năng)",
          "BEX",
          "PN",
          "Lâm Anh",
          "DYLAN",
          "Phi Long"
        ],
        "duration": 196,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2509/bc/23/p3fuv1f9qf.mp3?st=IBa53NbjRYRIk3tmk8Xr1g&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/07/11/5/d/2/f/1752201407404_300.jpg"
      },
      {
        "key": "bBO1iCakdpsh",
        "title": "Đạp số lên ga",
        "artists": [
          "KHOA",
          "BILLY100"
        ],
        "duration": 151,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2507/71/ee/lqf16mw83k.mp3?st=1-aFK90jETD_rwC-DMncvg&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/07/09/d/b/c/5/1752056227262_300.jpg"
      },
      {
        "key": "VQBJAQHOWmgM",
        "title": "CON GÁI (REMIX)",
        "artists": [
          "FEEZY",
          "1DEE"
        ],
        "duration": 153,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/CONGAIREMIX-FEEZYVietNam1DEE-37323293.mp3?st=-qhhkaecZ_doES4dkOXgmw&e=1794577147&a=0&p=0&r=fbc3c0bc52090968820c6cdc293bfb9a",
        "image": "https://image-cdn.nct.vn/song/2025/06/26/c/3/4/b/1750927623899_300.jpg"
      },
      {
        "key": "n9Cr3A7N97rO",
        "title": "Anh Không Hợp Với Yêu Đương (Mannus Remix)",
        "artists": [
          "Cao Trung Hiếu",
          "Hast"
        ],
        "duration": 243,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/AnhKhongHopVoiYeuDuongMannusRemix-CaoTrungHieuHastVietNam-37440863.mp3?st=bmpDhaEfceygoFrktGVT4Q&e=1794577147&a=0&p=0&r=fbc3c0bc52090968820c6cdc293bfb9a",
        "image": "https://image-cdn.nct.vn/song/2025/07/02/0/3/b/6/1751435672790_300.jpg"
      },
      {
        "key": "8fBWGX9hPFRW",
        "title": "GÃ SĂN CÁ",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Lâm Bảo Ngọc",
          "Quỳnh Anh Shyn",
          "MAIQUINN",
          "Saabirose",
          "Quang Hùng MasterD"
        ],
        "duration": 232,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2507/fd/84/4g56qmjsg0.mp3?st=9x2NubS7cNqv04-ONlxQcw&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/07/01/1/4/c/4/1751334001626_300.jpg"
      },
      {
        "key": "hzxaln2Xti2U",
        "title": "EM XINH EM BLING",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Pháo",
          "Phương Ly",
          "Juky San",
          "Chi Xê",
          "Hoàng Duyên"
        ],
        "duration": 202,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2506/19/07/dwwjpscho6.mp3?st=EHGdPPlz9F7WfJ8OSvsi8w&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/06/09/5/3/6/3/1749442857092_300.jpg"
      },
      {
        "key": "ZHbDkwNthphi",
        "title": "Thanh Xuân Yêu Em",
        "artists": [
          "Sing"
        ],
        "duration": 211,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/ThanhXuanYeuEm-Sing-37035931.mp3?st=6-xvN08x6uudlg9YdwnKAQ&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/05/29/9/8/7/1/1748488301882_300.jpg"
      },
      {
        "key": "9tnlqUId7YsA",
        "title": "ĐÃ XINH LẠI CÒN THÔNG MINH",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Bích Phương",
          "Miu Lê",
          "Phương Ly",
          "Bảo Anh",
          "Orange",
          "Lyly",
          "Hoàng Duyên",
          "Chi Xê",
          "Vũ Thảo My",
          "Ngô Lan Hương",
          "LAMOON",
          "Quỳnh Anh Shyn",
          "Saabirose",
          "Liu Grace",
          "Mỹ Mỹ"
        ],
        "duration": 236,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2506/1b/63/h48wv060p1.mp3?st=gge9MSKOZIh3d9ujfCgAuw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/06/02/e/b/8/e/1748842250540_300.jpg"
      },
      {
        "key": "gio1Wqg9NlIp",
        "title": "AAA",
        "artists": [
          "EM XINH \"SAY HI\"",
          "Tiên Tiên",
          "Phương Mỹ Chi",
          "Juky San",
          "Lâm Bảo Ngọc",
          "52Hz",
          "Pháo",
          "Han Sara",
          "DANMY",
          "Muộii",
          "Ánh Sáng AZA",
          "桃子A1J",
          "LyHan",
          "MAIQUINN",
          "Châu Bùi",
          "Yeolan"
        ],
        "duration": 236,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/resa/2506/a2/bd/xp08sucoef.mp3?st=w3OD2XKahYX-VOGougNDBw&e=1794568318&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/06/02/e/b/8/e/1748842250540_300.jpg"
      },
      {
        "key": "2b6tjPbaRCuX",
        "title": "Nắng cười",
        "artists": [
          "Namchan",
          "Tr.D"
        ],
        "duration": 180,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/NangCuoi-NamchanTrD-37028765.mp3?st=qSsOgbxL2lWxKUrZooShBw&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/05/28/b/7/d/b/1748426069764_300.jpg"
      },
      {
        "key": "hXLHLBEXi5ur",
        "title": "Yêu Rồi Để Đó (Son2M Remix)",
        "artists": [
          "Đàm Vĩnh Hưng"
        ],
        "duration": 301,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/YeuRoiDeDoRemixSon2M-DamVinhHung-37027919.mp3?st=41MZkEjAAkWPMfayqvgDKA&e=1794577147&a=0&p=0&r=fbc3c0bc52090968820c6cdc293bfb9a",
        "image": "https://image-cdn.nct.vn/song/2025/05/28/b/7/d/b/1748422502951_300.jpg"
      },
      {
        "key": "JGYZukyg4sH2",
        "title": "Bến Đỗ Hay Bão Tố (DJ Hiếu Phan Remix)",
        "artists": [
          "Đàm Vĩnh Hưng"
        ],
        "duration": 244,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/BenDoHayBaoToDJHieuPhan-DamVinhHung-37027918.mp3?st=rFxv_I4tnHmIAM4Usfg5MQ&e=1794577147&a=0&p=0&r=fbc3c0bc52090968820c6cdc293bfb9a",
        "image": "https://image-cdn.nct.vn/song/2025/05/28/b/7/d/b/1748422463780_300.jpg"
      },
      {
        "key": "QuQ5Abpdfad6",
        "title": "Đừng Phiền Anh (feat. Pháp Kiều)",
        "artists": [
          "Ali Hoàng Dương",
          "Pháp Kiều"
        ],
        "duration": 230,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/DungPhienAnhfeatPhapKieu-AliHoangDuongPhapKieu-36947727.mp3?st=EqK7lwof2ttoQKhhuySK-w&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/05/19/3/3/a/8/1747628343192_300.jpg"
      },
      {
        "key": "qp02WBOaW992",
        "title": "Dance All Night (VN Ver.)",
        "artists": [
          "V2"
        ],
        "duration": 237,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/DanceAllNightVNVer-V2TrungQuoc-36951694.mp3?st=yWdt1_TYBjwTfhw09j3DyQ&e=1794662781&a=0&p=0&r=46cf0f3efbb722452b75be57348d9317",
        "image": "https://image-cdn.nct.vn/song/2025/06/12/5/2/0/b/1749719950868_300.jpg"
      },
      {
        "key": "F30FCLsZidVt",
        "title": "Lặng Im Xa Rời (Remix)",
        "artists": [
          "Vũ ZF"
        ],
        "duration": 204,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/LangImXaRoiRemix-VuZF-36806721.mp3?st=T1qEysH2uGepkewQbYwbPA&e=1794577137&a=0&p=0&r=6e33b92896ab3191d9175465972f8ce6",
        "image": "https://image-cdn.nct.vn/song/2025/05/07/3/f/e/c/1746614513870_300.jpg"
      },
      {
        "key": "mPYgFS68g2qD",
        "title": "Chúng Ta Sau Này (Remix)",
        "artists": [
          "Bác Sĩ Mập Hồng",
          "CM1X"
        ],
        "duration": 211,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/ChungTaSauNayRemix-BacSiMapHongCM1X-36697022.mp3?st=63fRgf55NezYw8z78MbamA&e=1794577147&a=0&p=0&r=fbc3c0bc52090968820c6cdc293bfb9a",
        "image": "https://image-cdn.nct.vn/song/2025/04/28/4/0/2/0/1745812292191_300.jpg"
      },
      {
        "key": "Rj5mkaMoR6Df",
        "title": "Vấn Vương",
        "artists": [
          "buitruonglinh"
        ],
        "duration": 174,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/VanVuong-buitruonglinh-36582521.mp3?st=xry4bXer3Mk3hHuMKDYpvA&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/04/16/b/b/0/4/1744790764751_300.jpg"
      },
      {
        "key": "NeENTMlkanrN",
        "title": "át chủ bài",
        "artists": [
          "MiiNa",
          "RIN9",
          "DREAMeR"
        ],
        "duration": 206,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/AtChuBai-MiiNaDREAMeRRIN9DREAMeRVietNam-36456775.mp3?st=h9Iy7mJQPI7yhibml5wcXQ&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/04/08/5/2/0/0/1744098333685_300.jpg"
      },
      {
        "key": "N1Z9rXnM46wW",
        "title": "tần số chung",
        "artists": [
          "MiiNa",
          "RIN9",
          "DREAMeR"
        ],
        "duration": 166,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/TanSoChung-MiiNaDREAMeRRIN9DREAMeRVietNam-36456985.mp3?st=Op9f1TaR4gKuAjq4xS8b9w&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/04/08/5/2/0/0/1744098980201_300.jpg"
      },
      {
        "key": "Xn47CgVKxTAw",
        "title": "siêu người yêu",
        "artists": [
          "MiiNa",
          "RIN9",
          "DREAMeR"
        ],
        "duration": 198,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/SieuNguoiYeu-MiiNaDREAMeRRIN9DREAMeRVietNam-36456872.mp3?st=cTX3FvYEjRLbS_aCVrUOoQ&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/04/08/5/2/0/0/1744098770926_300.jpg"
      },
      {
        "key": "pYS242rdOCNZ",
        "title": "gương kia ngự ở trên tường",
        "artists": [
          "MiiNa",
          "RIN9",
          "DREAMeR"
        ],
        "duration": 216,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/GuongKiaNguOTrenTuong-MiiNaDREAMeRRIN9DREAMeRVietNam-36456956.mp3?st=-nglMmkw1Tr9bpCrmMVyrw&e=1794568319&a=8&p=0&r=1f4532d7-9778-42f1-9e41-384cf4b53d9b",
        "image": "https://image-cdn.nct.vn/song/2025/04/08/5/2/0/0/1744098936304_300.jpg"
      },
      {
        "key": "uIGOGELE6eHY",
        "title": "Ba Là Nhà (Remix Version)",
        "artists": [
          "Trung Tự",
          "BFF"
        ],
        "duration": 145,
        "kbit": 128,
        "streamUrl": "https://stream.nct.vn/NhacCuaTui2058/BaLaNhaRemixVersion-TrungTuBFF-36561115.mp3?st=2t5v424zswrcJtZByX9Qvg&e=1794577147&a=0&p=0&r=fbc3c0bc52090968820c6cdc293bfb9a",
        "image": "https://image-cdn.nct.vn/song/2025/04/14/7/7/1/d/1744618274966_300.jpg"
      }
    ]
  }
];

  const STORAGE_KEYS = {
    AUTH: 'xmusic_auth_config',
    PLAYLISTS: 'xmusic_playlists',
    ACTIVE_PLAYLIST_ID: 'xmusic_active_playlist_id',
    PUBLISHER_CACHE: 'xmusic_publisher_playlists_cache',
    PLAYLISTS_VERSION: 'xmusic_playlists_version',
    GITHUB_REPO: 'xmusic_github_repo'
  };

  // State
  let currentPlaylists = loadPlaylists();
  let activePlaylistId = loadActivePlaylistId();
  let publisherPlaylists = loadPublisherPlaylists();
  let activePublisherPlaylistId = publisherPlaylists[0]?.id || '';
  let authConfig = loadAuthConfig();
  let currentToken = localStorage.getItem('token') || '';
  let lastDashboardShuffleUndo = null;

  // DOM Elements
  const navBtns = document.querySelectorAll('.nav-item');
  const views = document.querySelectorAll('.content-view');
  const playlistsGrid = document.getElementById('playlists-cards-grid');
  const songsTableBody = document.getElementById('songs-table-body');
  const detailTitle = document.getElementById('detail-title');
  const detailMeta = document.getElementById('detail-meta');
  const navPlaylistCount = document.getElementById('nav-playlist-count');
  const navPublisherCount = document.getElementById('nav-publisher-count');
  const targetPlaylistSelect = document.getElementById('target-playlist-select');

  // Publisher Elements
  const publisherCardsGrid = document.getElementById('publisher-cards-grid');
  const publisherSongsTableBody = document.getElementById('publisher-songs-table-body');
  const pubDetailTitle = document.getElementById('pub-detail-title');
  const pubDetailMeta = document.getElementById('pub-detail-meta');
  const pubTargetPlaylistSelect = document.getElementById('pub-target-playlist-select');
  const btnCloneCurrentPub = document.getElementById('btn-clone-current-pub');

  // Search Elements
  const globalSearchInput = document.getElementById('global-search-input');
  const onlineSearchInput = document.getElementById('online-search-input');
  const btnExecuteSearch = document.getElementById('btn-execute-search');
  const searchResultsContainer = document.getElementById('search-results-container');

  // Config Elements
  const cfgUser = document.getElementById('cfg-username');
  const cfgPass = document.getElementById('cfg-password');
  const cfgAutoLogin = document.getElementById('cfg-autologin');
  const cfgAutoPop = document.getElementById('cfg-autopopulate');
  const btnSaveSettings = document.getElementById('btn-save-settings');
  const btnTestAuth = document.getElementById('btn-test-auth');
  const snippetCode = document.getElementById('snippet-code');
  const btnCopySnippet = document.getElementById('btn-copy-snippet');

  // Shuffle Elements
  const btnShufflePlaylist = document.getElementById('btn-shuffle-playlist');
  const btnUndoShuffle = document.getElementById('btn-undo-shuffle');

  // Audio Preview Elements
  const audioPreviewBar = document.getElementById('audio-preview-bar');
  const audioElement = document.getElementById('audio-element');
  const previewSongTitle = document.getElementById('preview-song-title');
  const previewSongArtist = document.getElementById('preview-song-artist');
  const btnClosePreview = document.getElementById('btn-close-preview');

  // Init
  initUI();
  autoVerifyToken();

  function initUI() {
    setupNavigation();
    renderPlaylists();
    renderActivePlaylistSongs();
    renderPublisherPlaylists();
    renderActivePublisherSongs();
    updateTargetPlaylistDropdown();
    updateConsoleSnippet();
    setupActions();
  }

  // State Loaders
  function loadPlaylists() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PLAYLISTS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Error reading playlists:', e);
    }
    localStorage.setItem(STORAGE_KEYS.PLAYLISTS, JSON.stringify(DEFAULT_PLAYLISTS));
    return DEFAULT_PLAYLISTS;
  }

  function savePlaylists(data) {
    currentPlaylists = data;
    localStorage.setItem(STORAGE_KEYS.PLAYLISTS, JSON.stringify(data));
    if (navPlaylistCount) navPlaylistCount.innerText = data.length;
    renderPlaylists();
    updateTargetPlaylistDropdown();
    updateConsoleSnippet();
  }

  function loadActivePlaylistId() {
    const id = localStorage.getItem(STORAGE_KEYS.ACTIVE_PLAYLIST_ID);
    if (id && currentPlaylists.some(p => p.id === id)) return id;
    const def = currentPlaylists[0] ? currentPlaylists[0].id : '';
    localStorage.setItem(STORAGE_KEYS.ACTIVE_PLAYLIST_ID, def);
    return def;
  }

  function setActivePlaylist(id) {
    activePlaylistId = id;
    localStorage.setItem(STORAGE_KEYS.ACTIVE_PLAYLIST_ID, id);
    if (btnUndoShuffle) btnUndoShuffle.style.display = 'none';
    lastDashboardShuffleUndo = null;
    renderPlaylists();
    renderActivePlaylistSongs();
  }

  function loadPublisherPlaylists() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PUBLISHER_CACHE);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    if (typeof DEFAULT_PUBLISHER_PLAYLISTS !== 'undefined' && Array.isArray(DEFAULT_PUBLISHER_PLAYLISTS) && DEFAULT_PUBLISHER_PLAYLISTS.length > 0) {
      return DEFAULT_PUBLISHER_PLAYLISTS;
    }
    return [];
  }

  function savePublisherPlaylists(data) {
    publisherPlaylists = data;
    localStorage.setItem(STORAGE_KEYS.PUBLISHER_CACHE, JSON.stringify(data));
    if (navPublisherCount) navPublisherCount.innerText = data.length;
    renderPublisherPlaylists();
    renderActivePublisherSongs();
  }

  async function fetchPublisherPlaylists() {
    try {
      if (!currentToken) return;
      const userInfoStr = localStorage.getItem('userInfo');
      let userId = '';
      if (userInfoStr) {
        try { userId = JSON.parse(userInfoStr).id || ''; } catch (e) {}
      }

      const url = `https://web.xmusicstation.com/api/v1/player/playlist/list?${userId ? `userId=${userId}&` : ''}pageIndex=1&pageSize=50`;
      const res = await fetch(url, {
        headers: {
          'Token': currentToken,
          'Authorization': 'Bearer ' + currentToken,
          'x-bgm-lang': 'vi'
        }
      });
      const data = await res.json();
      if (data.code === 0 && data.data && Array.isArray(data.data.items)) {
        savePublisherPlaylists(data.data.items);
        if (!activePublisherPlaylistId && data.data.items.length > 0) {
          activePublisherPlaylistId = data.data.items[0].id;
          renderActivePublisherSongs();
        }
        console.log(`[Dashboard] Đã tải ${data.data.items.length} danh sách phát từ nhà phát hành.`);
      }
    } catch (e) {
      console.warn('Lỗi tải publisher playlists:', e);
    }
  }

  function getAllPublisherSongs() {
    const map = new Map();
    publisherPlaylists.forEach(pl => {
      if (Array.isArray(pl.songDetails)) {
        pl.songDetails.forEach(s => {
          if (!map.has(s.key)) {
            map.set(s.key, Object.assign({}, s, {
              fromPublisherPlaylist: pl.name,
              publisherPlaylistId: pl.id
            }));
          }
        });
      }
    });
    return Array.from(map.values());
  }

  function loadAuthConfig() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.AUTH);
      return saved ? Object.assign({}, DEFAULT_AUTH, JSON.parse(saved)) : DEFAULT_AUTH;
    } catch (e) {
      return DEFAULT_AUTH;
    }
  }

  function saveAuthConfig(data) {
    authConfig = data;
    localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(data));
    updateConsoleSnippet();
  }

  // Shuffle Algorithms
  function shuffleArray(array) {
    const arr = array.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function smartShuffle(songs) {
    if (!songs || songs.length <= 2) return shuffleArray(songs || []);
    // 1. Fisher-Yates Shuffle toàn diện mảng: đảo ngẫu nhiên 100% mọi vị trí
    const shuffled = shuffleArray(songs);

    // 2. Smoothing pass: phân tách nghệ sĩ trùng lặp liên tiếp nếu có
    for (let i = 0; i < shuffled.length - 1; i++) {
      const curArtist = (shuffled[i].artists && shuffled[i].artists[0]) ? shuffled[i].artists[0].trim().toLowerCase() : '';
      const nextArtist = (shuffled[i + 1].artists && shuffled[i + 1].artists[0]) ? shuffled[i + 1].artists[0].trim().toLowerCase() : '';
      if (curArtist && nextArtist && curArtist === nextArtist) {
        // Tìm bài khác ca sĩ từ i + 2 trở đi để hoán đổi
        for (let j = i + 2; j < shuffled.length; j++) {
          const candidateArtist = (shuffled[j].artists && shuffled[j].artists[0]) ? shuffled[j].artists[0].trim().toLowerCase() : '';
          const candidatePrevArtist = (shuffled[j - 1].artists && shuffled[j - 1].artists[0]) ? shuffled[j - 1].artists[0].trim().toLowerCase() : '';
          if (candidateArtist !== curArtist && candidatePrevArtist !== curArtist) {
            const temp = shuffled[i + 1];
            shuffled[i + 1] = shuffled[j];
            shuffled[j] = temp;
            break;
          }
        }
      }
    }
    return shuffled;
  }

  // Navigation Setup
  function setupNavigation() {
    navBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        navBtns.forEach(b => b.classList.remove('active'));
        views.forEach(v => v.classList.remove('active'));
        btn.classList.add('active');
        const viewId = btn.dataset.view;
        const targetView = document.getElementById(viewId);
        if (targetView) targetView.classList.add('active');

        if (viewId === 'view-publisher') {
          renderPublisherPlaylists();
          renderActivePublisherSongs();
        }
      });
    });
  }

  // Render Playlists Cards Grid
  function renderPlaylists() {
    if (!playlistsGrid) return;
    if (navPlaylistCount) navPlaylistCount.innerText = currentPlaylists.length;

    playlistsGrid.innerHTML = currentPlaylists.map(pl => {
      const isActive = pl.id === activePlaylistId;
      const count = pl.songs ? pl.songs.length : 0;
      let icon = '🎵';
      if (pl.name.includes('🔥') || pl.name.includes('Trending')) icon = '🔥';
      else if (pl.name.includes('☕') || pl.name.includes('Acoustic')) icon = '☕';
      else if (pl.name.includes('⚡') || pl.name.includes('Remix') || pl.name.includes('EDM')) icon = '⚡';
      else if (pl.name.includes('🌧️') || pl.name.includes('Ballad') || pl.name.includes('Lofi')) icon = '🌧️';
      else if (pl.name.includes('🌿') || pl.name.includes('Indie') || pl.name.includes('Gen Z')) icon = '🌿';
      else if (pl.name.includes('🌸') || pl.name.includes('Tình Ca') || pl.name.includes('Love')) icon = '🌸';

      return `
        <div class="playlist-card ${isActive ? 'active' : ''}" data-id="${pl.id}">
          <div class="card-top">
            <span class="card-icon">${icon}</span>
            <span class="card-count-badge">${count} bài hát</span>
          </div>
          <div class="card-title">${pl.name}</div>
          <div class="card-desc">${pl.description || 'Chưa có mô tả'}</div>
        </div>
      `;
    }).join('');

    playlistsGrid.querySelectorAll('.playlist-card').forEach(card => {
      card.addEventListener('click', () => {
        setActivePlaylist(card.dataset.id);
      });
    });
  }

  // Render Active Playlist Songs
  function renderActivePlaylistSongs() {
    const pl = currentPlaylists.find(p => p.id === activePlaylistId);
    if (!pl) return;

    if (detailTitle) detailTitle.innerText = pl.name;
    const detailIcon = document.getElementById('detail-icon');
    let icon = '🎵';
    if (pl.name.includes('🔥') || pl.name.includes('Trending')) icon = '🔥';
    else if (pl.name.includes('☕') || pl.name.includes('Acoustic')) icon = '☕';
    else if (pl.name.includes('⚡') || pl.name.includes('Remix') || pl.name.includes('EDM')) icon = '⚡';
    else if (pl.name.includes('🌧️') || pl.name.includes('Ballad') || pl.name.includes('Lofi')) icon = '🌧️';
    else if (pl.name.includes('🌿') || pl.name.includes('Indie') || pl.name.includes('Gen Z')) icon = '🌿';
    else if (pl.name.includes('🌸') || pl.name.includes('Tình Ca') || pl.name.includes('Love')) icon = '🌸';
    if (detailIcon) detailIcon.innerText = icon;
    const totalSec = (pl.songs || []).reduce((acc, s) => acc + (s.duration || 0), 0);
    const min = Math.round(totalSec / 60);
    if (detailMeta) detailMeta.innerText = `${pl.songs ? pl.songs.length : 0} bài hát • Khoảng ${min} phút • ID: ${pl.id}`;

    if (!songsTableBody) return;

    if (!pl.songs || pl.songs.length === 0) {
      songsTableBody.innerHTML = `
        <tr>
          <td colspan="5" style="text-align: center; padding: 40px; color: #64748b;">
            Chưa có bài hát nào trong playlist này.<br>Bấm <b>Thêm bài hát</b> hoặc chuyển sang tab <b>Kho Nhà Phát Hành</b> để chọn bài!
          </td>
        </tr>
      `;
      return;
    }

    songsTableBody.innerHTML = pl.songs.map((s, idx) => `
      <tr>
        <td style="color: #64748b;">${idx + 1}</td>
        <td>
          <div class="song-title-cell">${s.title}</div>
          <div style="font-size: 11px; color: #64748b;">Key: ${s.key}</div>
        </td>
        <td>${(s.artists || []).join(', ') || 'Nhiều nghệ sĩ'}</td>
        <td>${formatDuration(s.duration)}</td>
        <td>
          <div class="table-actions">
            ${s.streamUrl ? `<button class="btn-tbl play-preview" data-url="${s.streamUrl}" data-title="${encodeURIComponent(s.title)}" data-artist="${encodeURIComponent((s.artists||[]).join(', '))}" title="Nghe thử">▶ Nghe</button>` : ''}
            <button class="btn-tbl btn-up" data-index="${idx}" title="Đưa lên" ${idx === 0 ? 'disabled' : ''}>▲</button>
            <button class="btn-tbl btn-down" data-index="${idx}" title="Đưa xuống" ${idx === pl.songs.length - 1 ? 'disabled' : ''}>▼</button>
            <button class="btn-tbl btn-del" data-index="${idx}" title="Xóa" style="color: #f87171;">✕</button>
          </div>
        </td>
      </tr>
    `).join('');

    // Table Actions
    songsTableBody.querySelectorAll('.play-preview').forEach(btn => {
      btn.addEventListener('click', () => {
        playPreviewAudio(btn.dataset.url, decodeURIComponent(btn.dataset.title), decodeURIComponent(btn.dataset.artist));
      });
    });

    songsTableBody.querySelectorAll('.btn-up').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.index);
        if (idx > 0) {
          const temp = pl.songs[idx];
          pl.songs[idx] = pl.songs[idx - 1];
          pl.songs[idx - 1] = temp;
          savePlaylists(currentPlaylists);
          renderActivePlaylistSongs();
        }
      });
    });

    songsTableBody.querySelectorAll('.btn-down').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.index);
        if (idx < pl.songs.length - 1) {
          const temp = pl.songs[idx];
          pl.songs[idx] = pl.songs[idx + 1];
          pl.songs[idx + 1] = temp;
          savePlaylists(currentPlaylists);
          renderActivePlaylistSongs();
        }
      });
    });

    songsTableBody.querySelectorAll('.btn-del').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.index);
        const removed = pl.songs.splice(idx, 1);
        savePlaylists(currentPlaylists);
        renderActivePlaylistSongs();
        showToast('Đã xóa bài "' + (removed[0]?.title || '') + '"', 'info');
      });
    });
  }

  // Render Publisher Playlists Cards
  function renderPublisherPlaylists() {
    if (!publisherCardsGrid) return;
    if (navPublisherCount) navPublisherCount.innerText = publisherPlaylists.length;

    if (publisherPlaylists.length === 0) {
      publisherCardsGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 30px; color: #94a3b8;">
          Đang kết nối tải danh sách từ máy chủ XMusicStation...
        </div>
      `;
      return;
    }

    if (!activePublisherPlaylistId) {
      activePublisherPlaylistId = publisherPlaylists[0].id;
    }

    publisherCardsGrid.innerHTML = publisherPlaylists.map(pl => {
      const isActive = String(pl.id) === String(activePublisherPlaylistId);
      const count = pl.songDetails ? pl.songDetails.length : (pl.songKeys?.length || 0);

      return `
        <div class="playlist-card ${isActive ? 'active' : ''}" data-id="${pl.id}">
          <div class="card-top">
            <span class="card-icon">📻</span>
            <span class="card-count-badge">${count} bài hát</span>
          </div>
          <div class="card-title">${pl.name}</div>
          <div class="card-desc">Playlist nhà phát hành • ID: ${pl.id}</div>
        </div>
      `;
    }).join('');

    publisherCardsGrid.querySelectorAll('.playlist-card').forEach(card => {
      card.addEventListener('click', () => {
        activePublisherPlaylistId = card.dataset.id;
        renderPublisherPlaylists();
        renderActivePublisherSongs();
      });
    });
  }

  // Render Songs for Selected Publisher Playlist
  function renderActivePublisherSongs() {
    if (!publisherSongsTableBody) return;
    const pl = publisherPlaylists.find(p => String(p.id) === String(activePublisherPlaylistId));

    if (!pl) {
      publisherSongsTableBody.innerHTML = `
        <tr><td colspan="5" style="text-align: center; padding: 30px; color: #64748b;">Chọn một playlist nhà phát hành ở trên để xem bài hát.</td></tr>
      `;
      return;
    }

    if (pubDetailTitle) pubDetailTitle.innerText = pl.name;
    const songs = pl.songDetails || [];
    const totalSec = songs.reduce((acc, s) => acc + (s.duration || 0), 0);
    const min = Math.round(totalSec / 60);
    if (pubDetailMeta) pubDetailMeta.innerText = `${songs.length} bài hát • Khoảng ${min} phút • ID: ${pl.id}`;

    if (songs.length === 0) {
      publisherSongsTableBody.innerHTML = `
        <tr><td colspan="5" style="text-align: center; padding: 30px; color: #64748b;">Danh sách này chưa có bài hát chi tiết.</td></tr>
      `;
      return;
    }

    publisherSongsTableBody.innerHTML = songs.map((s, idx) => `
      <tr>
        <td style="color: #64748b;">${idx + 1}</td>
        <td>
          <div class="song-title-cell">${s.title}</div>
          <div style="font-size: 11px; color: #64748b;">Key: ${s.key}</div>
        </td>
        <td>${(s.artists || []).join(', ') || 'Nhiều nghệ sĩ'}</td>
        <td>${formatDuration(s.duration)}</td>
        <td>
          <div class="table-actions">
            ${s.streamUrl ? `<button class="btn-tbl play-preview" data-url="${s.streamUrl}" data-title="${encodeURIComponent(s.title)}" data-artist="${encodeURIComponent((s.artists||[]).join(', '))}" title="Nghe thử">▶ Nghe</button>` : ''}
            <button class="btn-primary btn-add-pub-song" data-idx="${idx}" style="padding: 5px 10px; font-size: 11.5px;">+ Thêm vào list</button>
          </div>
        </td>
      </tr>
    `).join('');

    publisherSongsTableBody.querySelectorAll('.play-preview').forEach(btn => {
      btn.addEventListener('click', () => {
        playPreviewAudio(btn.dataset.url, decodeURIComponent(btn.dataset.title), decodeURIComponent(btn.dataset.artist));
      });
    });

    publisherSongsTableBody.querySelectorAll('.btn-add-pub-song').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-idx'), 10);
        const song = songs[idx];
        const targetId = pubTargetPlaylistSelect ? pubTargetPlaylistSelect.value : activePlaylistId;
        const targetPl = currentPlaylists.find(p => p.id === targetId);

        if (targetPl) {
          if (targetPl.songs.some(existing => existing.key === song.key)) {
            showToast('Bài hát này đã có trong danh sách của bạn!', 'info');
            return;
          }
          targetPl.songs.push({
            key: song.key,
            title: song.title,
            artists: song.artists || [],
            duration: song.duration || 0,
            kbit: song.kbit || 128,
            streamUrl: song.streamUrl || '',
            image: song.image || ''
          });
          savePlaylists(currentPlaylists);
          renderActivePlaylistSongs();
          btn.innerText = '✓ Đã thêm';
          btn.disabled = true;
          btn.style.background = '#10b981';
          showToast('Đã thêm "' + song.title + '" vào ' + targetPl.name, 'success');
        }
      });
    });
  }

  function updateTargetPlaylistDropdown() {
    const opts = currentPlaylists.map(p => 
      `<option value="${p.id}" ${p.id === activePlaylistId ? 'selected' : ''}>${p.name} (${p.songs ? p.songs.length : 0} bài)</option>`
    ).join('');

    if (targetPlaylistSelect) targetPlaylistSelect.innerHTML = opts;
    if (pubTargetPlaylistSelect) pubTargetPlaylistSelect.innerHTML = opts;
  }

  function formatDuration(sec) {
    if (!sec || isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  // Audio Preview Controller
  function playPreviewAudio(url, title, artist) {
    if (!audioPreviewBar || !audioElement) return;
    audioPreviewBar.style.display = 'flex';
    if (previewSongTitle) previewSongTitle.innerText = title;
    if (previewSongArtist) previewSongArtist.innerText = artist;
    audioElement.src = url;
    audioElement.play().catch(e => console.warn('Audio play prevented:', e));
  }

  if (btnClosePreview && audioElement && audioPreviewBar) {
    btnClosePreview.addEventListener('click', () => {
      audioElement.pause();
      audioElement.src = '';
      audioPreviewBar.style.display = 'none';
    });
  }

  // Live Hybrid Song Search (Matches online API + Publisher Playlists Catalog)
  async function performSearch(query) {
    if (!query || !query.trim()) return;
    if (!searchResultsContainer) return;

    const kw = query.trim();
    const kwNorm = kw.toLowerCase();

    searchResultsContainer.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #a5b4fc;">Đang tìm kiếm kết hợp thông minh (Online + Kho Nhà Phát Hành)...</div>';

    try {
      // 1. Search locally in publisher playlists songs
      const pubSongs = getAllPublisherSongs();
      const matchedPubSongs = pubSongs.filter(s => {
        const t = (s.title || '').toLowerCase();
        const a = (s.artists || []).join(' ').toLowerCase();
        return t.includes(kwNorm) || a.includes(kwNorm);
      });

      // 2. Search online API
      if (!currentToken) await autoVerifyToken();

      let onlineSongs = [];
      try {
        const res = await fetch('https://web.xmusicstation.com/api/v1/player/playlist/search-songs?keyword=' + encodeURIComponent(kw), {
          headers: {
            'Token': currentToken,
            'Authorization': 'Bearer ' + currentToken,
            'x-bgm-lang': 'vi'
          }
        });
        const data = await res.json();
        if (data.code === 0 && Array.isArray(data.data)) {
          onlineSongs = data.data;
        }
      } catch (e) {}

      // 3. Merge & Deduplicate
      const combined = [];
      const seenKeys = new Set();

      matchedPubSongs.forEach(s => {
        seenKeys.add(s.key);
        combined.push(Object.assign({}, s, { isFromPublisher: true }));
      });

      onlineSongs.forEach(s => {
        if (!seenKeys.has(s.key)) {
          seenKeys.add(s.key);
          combined.push(Object.assign({}, s, { isFromPublisher: false }));
        }
      });

      if (combined.length > 0) {
        searchResultsContainer.innerHTML = combined.map((s, idx) => `
          <div class="result-card">
            <div class="result-info">
              <div class="result-title">${s.title}</div>
              <div class="result-artist">${(s.artists || []).join(', ') || 'Nhiều nghệ sĩ'} • ${formatDuration(s.duration)}</div>
              ${s.isFromPublisher ? `<span class="result-source-tag publisher">📻 Kho Nhà Phát Hành: ${s.fromPublisherPlaylist || ''}</span>` : `<span class="result-source-tag online">🌐 Online XMusic</span>`}
            </div>
            <div style="display: flex; gap: 6px;">
              ${s.streamUrl ? `<button class="btn-tbl play-preview" data-url="${s.streamUrl}" data-title="${encodeURIComponent(s.title)}" data-artist="${encodeURIComponent((s.artists||[]).join(', '))}" title="Nghe thử">▶</button>` : ''}
              <button class="btn-primary btn-add-to-target" data-idx="${idx}" style="padding: 6px 12px; font-size: 12px;">+ Thêm</button>
            </div>
          </div>
        `).join('');

        searchResultsContainer.querySelectorAll('.play-preview').forEach(btn => {
          btn.addEventListener('click', () => {
            playPreviewAudio(btn.dataset.url, decodeURIComponent(btn.dataset.title), decodeURIComponent(btn.dataset.artist));
          });
        });

        searchResultsContainer.querySelectorAll('.btn-add-to-target').forEach(btn => {
          btn.addEventListener('click', () => {
            const idx = parseInt(btn.getAttribute('data-idx'), 10);
            const song = combined[idx];
            const targetId = targetPlaylistSelect ? targetPlaylistSelect.value : activePlaylistId;
            const targetPl = currentPlaylists.find(p => p.id === targetId);

            if (targetPl) {
              if (targetPl.songs.some(existing => existing.key === song.key)) {
                showToast('Bài hát này đã có trong danh sách!', 'info');
                return;
              }
              targetPl.songs.push({
                key: song.key,
                title: song.title,
                artists: song.artists || [],
                duration: song.duration || 0,
                kbit: song.kbit || 128,
                streamUrl: song.streamUrl || '',
                image: song.image || ''
              });
              savePlaylists(currentPlaylists);
              renderActivePlaylistSongs();
              btn.innerText = '✓ Đã thêm';
              btn.disabled = true;
              btn.style.background = '#10b981';
              showToast('Đã thêm bài hát vào ' + targetPl.name, 'success');
            }
          });
        });
      } else {
        searchResultsContainer.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #64748b;">Không tìm thấy bài hát nào phù hợp với từ khóa.</div>';
      }
    } catch (err) {
      console.error('Search error:', err);
      searchResultsContainer.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #ef4444;">Lỗi khi tìm kiếm bài hát: ' + err.message + '</div>';
    }
  }

  // Auto verify and fetch token
  async function autoVerifyToken() {
    try {
      const res = await fetch('https://web.xmusicstation.com/api/v1/pub/player/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: authConfig.username, password: authConfig.password })
      });
      const data = await res.json();
      if (data.code === 0 && data.data?.token) {
        currentToken = data.data.token;
        localStorage.setItem('token', currentToken);
        localStorage.setItem('userInfo', JSON.stringify(data.data.userInfo));
        updateAccountUI(data.data.userInfo);
        fetchPublisherPlaylists();
        return true;
      }
    } catch (e) {
      console.warn('Auto auth verify error:', e);
    }
    return false;
  }

  function updateAccountUI(info) {
    const statusText = document.getElementById('account-status-text');
    const fullname = document.getElementById('account-fullname');
    const sub = document.getElementById('account-sub');
    const valFullname = document.getElementById('info-val-fullname');
    const valAddress = document.getElementById('info-val-address');

    if (statusText) statusText.innerText = 'Đã kết nối';
    if (fullname && info.fullname) fullname.innerText = info.fullname;
    if (sub && info.username) sub.innerText = info.username + ' • ID: ' + info.id;
    if (valFullname && info.fullname) valFullname.innerText = info.fullname;
    if (valAddress && info.address) valAddress.innerText = info.address;
  }

  // Update Console Snippet
  function updateConsoleSnippet() {
    if (!snippetCode) return;
    const payload = {
      token: currentToken,
      playlists: currentPlaylists,
      activePlaylistId: activePlaylistId,
      autoPopulate: authConfig.autoPopulate
    };
    snippetCode.innerText = `// Dán đoạn mã này vào Console (F12) trên trang player.xmusicstation.com để đồng bộ:
localStorage.setItem('xmusic_playlists', JSON.stringify(${JSON.stringify(currentPlaylists)}));
localStorage.setItem('xmusic_active_playlist_id', '${activePlaylistId}');
localStorage.setItem('xmusic_auto_populate_on_load', '${authConfig.autoPopulate}');
console.log('✅ Đã đồng bộ thành công ' + ${currentPlaylists.length} + ' Playlist sang Web Player!');`;
  }

  const OFFICIAL_GITHUB_REPO = Object.freeze({
    owner: 'hotrocvst-cell',
    repo: 'xmusic-station',
    fullName: 'hotrocvst-cell/xmusic-station',
    url: 'https://github.com/hotrocvst-cell/xmusic-station',
    rawVersionUrl: 'https://raw.githubusercontent.com/hotrocvst-cell/xmusic-station/main/version.json',
    rawPlaylistsUrl: 'https://raw.githubusercontent.com/hotrocvst-cell/xmusic-station/main/sample-playlists.json',
    rawUserscriptUrl: 'https://raw.githubusercontent.com/hotrocvst-cell/xmusic-station/main/userscript/xmusic-auto-playlist.user.js',
    releasesUrl: 'https://github.com/hotrocvst-cell/xmusic-station/releases/latest'
  });

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function compareVersions(v1, v2) {
    if (!v1 || !v2) return 0;
    const p1 = String(v1).replace(/^v/, '').split('.').map(Number);
    const p2 = String(v2).replace(/^v/, '').split('.').map(Number);
    for (let i = 0; i < Math.max(p1.length, p2.length); i++) {
      const num1 = p1[i] || 0;
      const num2 = p2[i] || 0;
      if (num1 > num2) return 1;
      if (num1 < num2) return -1;
    }
    return 0;
  }

  async function checkDashboardGithubUpdates(resultContainer) {
    if (!resultContainer) return;

    resultContainer.innerHTML = `
      <div style="color: #94a3b8; font-size: 13px; text-align: center; padding: 16px;">
        Đang kết nối tới GitHub Admin (${OFFICIAL_GITHUB_REPO.fullName})...
      </div>
    `;

    try {
      const rawVersionUrl = `${OFFICIAL_GITHUB_REPO.rawVersionUrl}?t=${Date.now()}`;
      const res = await fetch(rawVersionUrl);

      if (!res.ok) {
        resultContainer.innerHTML = `
          <div style="background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.3); border-radius: 8px; padding: 12px; color: #fca5a5; font-size: 13px; line-height: 1.5;">
            Không tìm thấy file <code>version.json</code> trên kho chính thức <b>${OFFICIAL_GITHUB_REPO.fullName}</b> (HTTP ${res.status}).
          </div>
        `;
        return;
      }

      const remote = await res.json();
      const currentVer = localStorage.getItem('xmusic_playlists_version') || '2.5.0';
      const isNewer = compareVersions(remote.version, currentVer) > 0;

      let html = '';
      if (isNewer) {
        html = `
          <div style="background: rgba(52, 211, 153, 0.1); border: 1px solid rgba(52, 211, 153, 0.35); border-radius: 12px; padding: 18px;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px;">
              <span class="xmusic-ver-pill new" style="background: rgba(52,211,153,0.2); color:#34d399; font-weight:700; padding:4px 12px; border-radius:20px;">
                🎉 Có phiên bản mới: v${escapeHtml(remote.version)}
              </span>
              <span style="font-size: 12px; color: #94a3b8;">${escapeHtml(remote.updatedAt || '')}</span>
            </div>
            <div style="font-weight: 700; color: #fff; font-size: 15px; margin-bottom: 8px;">
              ${escapeHtml(remote.name || 'Bản cập nhật từ Admin')}
            </div>
            <div style="background: rgba(15,23,42,0.6); padding: 12px; border-radius: 8px; margin-bottom: 14px;">
              <div style="font-weight: 600; color: #34d399; font-size: 13px; margin-bottom: 6px;">Nội dung cập nhật mới:</div>
              <ul style="margin: 0 0 0 18px; color: #cbd5e1; font-size: 13px; line-height: 1.6;">
                ${(remote.releaseNotes || []).map(n => `<li>${escapeHtml(n)}</li>`).join('')}
              </ul>
            </div>
            <div style="display: flex; flex-direction: column; gap: 8px;">
              <button id="btn-dash-apply-github-pl" class="btn btn-primary" style="width: 100%;">
                ⚡ 1. Nạp Kho Nhạc Mới Từ Admin (Giữ Playlist Riêng)
              </button>
              <a href="${OFFICIAL_GITHUB_REPO.rawUserscriptUrl}" target="_blank" class="btn btn-secondary" style="text-align: center; text-decoration: none;">
                📥 2. Cập Nhật Tampermonkey Script
              </a>
              <a href="${OFFICIAL_GITHUB_REPO.releasesUrl}" target="_blank" class="btn btn-secondary" style="text-align: center; text-decoration: none;">
                📦 3. Tải Extension .zip Từ GitHub Releases
              </a>
            </div>
          </div>
        `;
      } else {
        html = `
          <div style="background: rgba(56, 189, 248, 0.1); border: 1px solid rgba(56, 189, 248, 0.3); border-radius: 12px; padding: 18px;">
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
              <span style="font-size: 20px;">✅</span>
              <span style="font-weight: 700; color: #38bdf8; font-size: 15px;">Bạn đang sử dụng phiên bản mới nhất (v${escapeHtml(currentVer)})!</span>
            </div>
            <p style="font-size: 13px; color: #94a3b8; margin-bottom: 14px;">
              Kho Admin: <b>${OFFICIAL_GITHUB_REPO.fullName}</b> • Tổng bài hát: ${remote.totalSongs || 450} bài tuyển chọn.
            </p>
            <button id="btn-dash-force-github-pl" class="btn btn-secondary" style="width: 100%; margin-bottom: 8px;">
              🔄 Nạp lại kho 450 bài từ Admin (Đồng bộ tức thì)
            </button>
            <a href="${OFFICIAL_GITHUB_REPO.url}" target="_blank" class="btn btn-secondary" style="display: block; text-align: center; text-decoration: none;">
              🌐 Mở Kho GitHub Admin
            </a>
          </div>
        `;
      }

      resultContainer.innerHTML = html;

      const applyBtn = resultContainer.querySelector('#btn-dash-apply-github-pl') || resultContainer.querySelector('#btn-dash-force-github-pl');
      if (applyBtn) {
        applyBtn.addEventListener('click', async () => {
          applyBtn.textContent = 'Đang tải từ Admin GitHub...';
          applyBtn.disabled = true;
          try {
            const plRes = await fetch(`${OFFICIAL_GITHUB_REPO.rawPlaylistsUrl}?t=${Date.now()}`);
            const plData = await plRes.json();
            if (Array.isArray(plData) && plData.length > 0) {
              smartUpdatePlaylists(plData, true);
              localStorage.setItem('xmusic_playlists_version', remote.version);
              showToast(`Đã đồng bộ ${plData.length} playlist (v${remote.version}) từ Admin!`, 'success');
              checkDashboardGithubUpdates(resultContainer);
            } else {
              showToast('Dữ liệu playlist từ Admin không hợp lệ!', 'error');
            }
          } catch (err) {
            showToast('Lỗi khi tải từ GitHub: ' + err.message, 'error');
          } finally {
            applyBtn.textContent = '⚡ 1. Nạp Kho Nhạc Mới Từ Admin';
            applyBtn.disabled = false;
          }
        });
      }
    } catch (e) {
      resultContainer.innerHTML = `
        <div style="color: #f87171; font-size: 13px; background: rgba(239,68,68,0.1); padding: 12px; border-radius: 8px;">
          Lỗi kết nối GitHub Admin: ${escapeHtml(e.message)}
        </div>
      `;
    }
  }

  // Setup Actions & Event Listeners
  function setupActions() {
    // Top Bar Actions
    const btnNewTop = document.getElementById('btn-new-playlist-top');
    const btnExport = document.getElementById('btn-export-all');
    const btnImport = document.getElementById('btn-import-all');
    const fileImport = document.getElementById('file-import-input');
    const btnReset = document.getElementById('btn-reset-samples');

    if (btnNewTop) btnNewTop.addEventListener('click', createNewPlaylist);

    
    // GitHub Update Center (Locked to Admin official repo)
    const btnCheckGithubDash = document.getElementById('btn-check-github-dash');
    const dashResultArea = document.getElementById('dash-github-check-result');

    if (btnCheckGithubDash && dashResultArea) {
      btnCheckGithubDash.addEventListener('click', () => {
        checkDashboardGithubUpdates(dashResultArea);
      });
    }

    const btnShareModal = document.getElementById('btn-share-modal');
    if (btnShareModal) btnShareModal.addEventListener('click', () => openDashboardImportModal());

    const btnSyncCloud = document.getElementById('btn-sync-cloud');
    if (btnSyncCloud) btnSyncCloud.addEventListener('click', () => openDashboardSyncModal());

    const btnShareActive = document.getElementById('btn-share-active');
    if (btnShareActive) {
      btnShareActive.addEventListener('click', () => {
        const pl = currentPlaylists.find(p => p.id === activePlaylistId);
        if (pl) openDashboardShareModal(pl);
      });
    }

    if (btnReset) {
      btnReset.addEventListener('click', () => {
        if (confirm('Khôi phục lại 6 danh sách phát mẫu tuyển chọn v2.2.0 (450 bài hát)? Các bài hát tự thêm sẽ bị đặt lại.')) {
          savePlaylists(DEFAULT_PLAYLISTS);
          setActivePlaylist(DEFAULT_PLAYLISTS[0].id);
          showToast('Đã khôi phục 3 danh sách phát mẫu v2.5.0 (300 bài)!', 'success');
        }
      });
    }

    // Shuffle & Undo Playlist Actions
    if (btnShufflePlaylist) {
      btnShufflePlaylist.addEventListener('click', () => {
        const pl = currentPlaylists.find(p => p.id === activePlaylistId);
        if (!pl || !pl.songs || pl.songs.length < 2) {
          showToast('Cần ít nhất 2 bài hát để xáo trộn!', 'info');
          return;
        }

        lastDashboardShuffleUndo = {
          playlistId: activePlaylistId,
          songs: pl.songs.slice()
        };

        pl.songs = smartShuffle(pl.songs);
        savePlaylists(currentPlaylists);
        renderActivePlaylistSongs();
        if (btnUndoShuffle) btnUndoShuffle.style.display = 'inline-flex';
        showToast('🔀 Đã xáo trộn danh sách thông minh (cách ca sĩ)!', 'success');
      });
    }

    if (btnUndoShuffle) {
      btnUndoShuffle.addEventListener('click', () => {
        if (!lastDashboardShuffleUndo) return;
        const pl = currentPlaylists.find(p => p.id === lastDashboardShuffleUndo.playlistId);
        if (pl) {
          pl.songs = lastDashboardShuffleUndo.songs.slice();
          savePlaylists(currentPlaylists);
          renderActivePlaylistSongs();
          lastDashboardShuffleUndo = null;
          btnUndoShuffle.style.display = 'none';
          showToast('↩ Đã hoàn tác thứ tự danh sách ban đầu!', 'info');
        }
      });
    }

    // Clone Publisher Playlist
    if (btnCloneCurrentPub) {
      btnCloneCurrentPub.addEventListener('click', () => {
        const pub = publisherPlaylists.find(p => String(p.id) === String(activePublisherPlaylistId));
        if (!pub || !pub.songDetails || pub.songDetails.length === 0) {
          showToast('Danh sách nhà phát hành này chưa có bài hát.', 'error');
          return;
        }

        const newPl = {
          id: 'cloned-' + Date.now(),
          name: '⭐ ' + pub.name,
          description: 'Sao chép từ danh sách nhà phát hành (' + pub.songDetails.length + ' bài)',
          createdAt: new Date().toISOString(),
          songs: pub.songDetails.map(s => ({
            key: s.key,
            title: s.title,
            artists: s.artists || [],
            duration: s.duration || 0,
            kbit: s.kbit || 128,
            streamUrl: s.streamUrl || '',
            image: s.image || ''
          }))
        };

        currentPlaylists.push(newPl);
        savePlaylists(currentPlaylists);
        setActivePlaylist(newPl.id);

        // Switch to view-playlists
        const navPlaylists = document.getElementById('nav-btn-playlists');
        if (navPlaylists) navPlaylists.click();
        showToast('Đã sao chép "' + newPl.name + '" thành Playlist cá nhân của bạn!', 'success');
      });
    }

    // Detail Actions
    const btnEditInfo = document.getElementById('btn-edit-playlist-info');
    const btnAddSongs = document.getElementById('btn-add-songs-to-active');
    const btnDelActive = document.getElementById('btn-delete-active-playlist');

    if (btnEditInfo) {
      btnEditInfo.addEventListener('click', () => {
        const pl = currentPlaylists.find(p => p.id === activePlaylistId);
        if (!pl) return;
        const newName = prompt('Nhập tên mới cho playlist:', pl.name);
        if (newName && newName.trim()) {
          pl.name = newName.trim();
          savePlaylists(currentPlaylists);
          renderPlaylists();
          renderActivePlaylistSongs();
          showToast('Đã đổi tên danh sách phát!', 'success');
        }
      });
    }

    if (btnAddSongs) {
      btnAddSongs.addEventListener('click', () => {
        const navSearch = document.getElementById('nav-btn-search');
        if (navSearch) navSearch.click();
      });
    }

    if (btnDelActive) {
      btnDelActive.addEventListener('click', () => {
        if (currentPlaylists.length <= 1) {
          showToast('Phải giữ lại ít nhất 1 danh sách phát!', 'error');
          return;
        }
        const pl = currentPlaylists.find(p => p.id === activePlaylistId);
        if (confirm(`Bạn có chắc chắn muốn xóa playlist "${pl?.name}"?`)) {
          currentPlaylists = currentPlaylists.filter(p => p.id !== activePlaylistId);
          setActivePlaylist(currentPlaylists[0].id);
          savePlaylists(currentPlaylists);
          showToast('Đã xóa playlist thành công.', 'info');
        }
      });
    }

    // Export/Import Actions
    if (btnExport) {
      btnExport.addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(currentPlaylists, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `xmusic_playlists_backup_${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast('Đã xuất file sao lưu thành công!', 'success');
      });
    }

    if (btnImport && fileImport) {
      btnImport.addEventListener('click', () => fileImport.click());
      fileImport.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (evt) => {
          try {
            const data = JSON.parse(evt.target.result);
            if (Array.isArray(data) && data.length > 0) {
              savePlaylists(data);
              setActivePlaylist(data[0].id);
              showToast('Đã nhập thành công ' + data.length + ' danh sách phát!', 'success');
            } else {
              showToast('File JSON không đúng định dạng danh sách!', 'error');
            }
          } catch (err) {
            showToast('Lỗi đọc file: ' + err.message, 'error');
          }
        };
        reader.readAsText(file);
      });
    }

    // Online Search triggers
    if (btnExecuteSearch && onlineSearchInput) {
      btnExecuteSearch.addEventListener('click', () => performSearch(onlineSearchInput.value));
      onlineSearchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') performSearch(onlineSearchInput.value);
      });
    }

    if (globalSearchInput) {
      globalSearchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
          const val = globalSearchInput.value;
          const navSearch = document.getElementById('nav-btn-search');
          if (navSearch) navSearch.click();
          if (onlineSearchInput) onlineSearchInput.value = val;
          performSearch(val);
        }
      });
    }

    // Save Settings
    if (btnSaveSettings) {
      btnSaveSettings.addEventListener('click', () => {
        const u = cfgUser?.value.trim();
        const p = cfgPass?.value.trim();
        const al = cfgAutoLogin?.checked;
        const ap = cfgAutoPop?.checked;

        if (!u || !p) {
          showToast('Vui lòng nhập tài khoản và mật khẩu!', 'error');
          return;
        }

        saveAuthConfig({ username: u, password: p, autoLogin: !!al, autoPopulate: !!ap });
        showToast('Đã lưu cấu hình tài khoản vào LocalStorage!', 'success');
      });
    }

    // Test Auth
    if (btnTestAuth) {
      btnTestAuth.addEventListener('click', async () => {
        showToast('Đang kiểm tra ủy quyền tài khoản...', 'info');
        const ok = await autoVerifyToken();
        if (ok) {
          showToast('Ủy quyền thành công! Tài khoản hoạt động tốt.', 'success');
        } else {
          showToast('Ủy quyền thất bại. Vui lòng kiểm tra lại tài khoản/mật khẩu.', 'error');
        }
      });
    }

    // Toggle PW
    const btnTogglePw = document.getElementById('btn-toggle-pw');
    if (btnTogglePw && cfgPass) {
      btnTogglePw.addEventListener('click', () => {
        cfgPass.type = cfgPass.type === 'password' ? 'text' : 'password';
      });
    }

    // Copy snippet
    if (btnCopySnippet && snippetCode) {
      btnCopySnippet.addEventListener('click', () => {
        navigator.clipboard.writeText(snippetCode.innerText).then(() => {
          showToast('Đã sao chép mã cài đặt nhanh!', 'success');
        });
      });
    }
  }

  function createNewPlaylist() {
    const name = prompt('Nhập tên danh sách phát mới:');
    if (name && name.trim()) {
      const newPl = {
        id: 'playlist-' + Date.now(),
        name: name.trim(),
        description: 'Tạo lúc ' + new Date().toLocaleString('vi-VN'),
        createdAt: new Date().toISOString(),
        songs: []
      };
      currentPlaylists.push(newPl);
      savePlaylists(currentPlaylists);
      setActivePlaylist(newPl.id);
      showToast('Đã tạo playlist "' + newPl.name + '"', 'success');
    }
  }

  // Toast System
  function showToast(message, type = 'info', duration = 3000) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️';
    toast.innerHTML = '<span>' + icon + '</span><span>' + message + '</span>';
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }
});
