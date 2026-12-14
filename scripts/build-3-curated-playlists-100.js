/**
 * scripts/build-3-curated-playlists-100.js
 * Tuyển chọn 3 BXH danh sách phát mẫu tiết tấu sôi động, chủ đề vui nhộn (100 bài / chủ đề = 300 bài):
 * 1. ⚡ BXH V-Pop Sôi Động & Vui Nhộn (100 bài)
 * 2. 🎤 BXH Rap Việt Tiết Tấu & Năng Lượng (100 bài)
 * 3. 🔥 BXH Remix, EDM & Party Quẩy Hết Mình (100 bài)
 *
 * TIÊU CHÍ NGHIÊM NGẶT:
 * - Chỉ chọn nhạc có tiết tấu nhanh/vui tươi, chủ đề tích cực, sôi động, tiệc tùng, mùa hè, yêu đời.
 * - LOẠI BỎ HOÀN TOÀN nhạc tâm trạng buồn, thất tình, cô đơn, sầu, lofi, ballad chậm, không lời, beat, karaoke.
 * - Dữ liệu trích xuất từ 3,280 bài hát bản quyền trong scripts/all-available-songs.json.
 */

const fs = require('fs');
const path = require('path');

const allSongs = JSON.parse(fs.readFileSync(path.join(__dirname, 'all-available-songs.json'), 'utf8'));

function cleanSong(s) {
  if (!s) return null;
  return {
    key: s.key,
    title: (s.title || '').trim(),
    artists: (s.artists || []).map(a => a.trim().replace(/^,\s*/, '')).filter(Boolean),
    duration: s.duration || 0,
    kbit: s.kbit || 128,
    streamUrl: s.streamUrl || '',
    image: s.image || ''
  };
}

// Lọc bỏ beat, karaoke, nhạc cụ không lời
function isVocal(s) {
  const g = (s.genre || '').toLowerCase();
  const t = (s.title || '').toLowerCase();
  if (g === 'beat' || g === 'không lời' || g === 'trữ tình' || g === 'blues/jazz') return false;
  if (
    t.includes('karaoke') || t.includes('playback') || t.includes('tập hát') ||
    t.endsWith(' beat') || t.includes('(beat)') || t.includes('instrumental') ||
    t.includes('piano') || t.includes('guitar') || t.includes('nhạc không lời')
  ) {
    return false;
  }
  return true;
}

// Loại bỏ nhạc tâm trạng buồn, sầu, cô đơn, lofi, ballad chậm
const SAD_AND_LOFI_KEYWORDS = [
  'lofi', 'lo-fi', 'chill', 'ballad', 'buồn', 'cô đơn', 'khóc', 'nước mắt',
  'chia tay', 'tan vỡ', 'lỡ làng', 'sầu', 'nỗi đau', 'đau', 'tuyệt vọng',
  'một mình', 'suy', 'thất tình', 'tâm trạng', 'mưa', 'nhớ về', 'chẳng thể',
  'tệ quá', 'quá khờ', 'người cũ', 'từng yêu', 'dĩ vãng', 'cô liêu', 'lẻ loi',
  'vỡ tan', 'bỏ quên', 'trái tim', 'xót xa', 'lệ', 'tình buồn', 'đêm dài',
  'bạc phận', 'sóng gió', 'lỡ duyên', 'vấn duyên', 'phận duyên', 'si tình',
  'hết thương', 'cạn nhớ', 'sai lầm', 'dối gian', 'giá như', 'nếu như',
  'acoustic', 'chậm lại', 'tự sự', 'hoài niệm', 'xa rồi', 'cách xa', 'phai',
  'tàn phai', 'lạc mất', 'quên người', 'hết đi', 'xin lỗi', 'vô vọng', 'gạt đi'
];

function isUpbeatAndNotSad(s) {
  const t = (s.title || '').toLowerCase();
  const h = (s.sourceHint || '').toLowerCase();
  const g = (s.genre || '').toLowerCase();

  if (h.includes('lofi') || h.includes('chill') || h.includes('acoustic') || h.includes('piano') || h.includes('guitar')) {
    return false;
  }
  for (const kw of SAD_AND_LOFI_KEYWORDS) {
    // Ngoại lệ cho bài vui có từ trùng như "Cơn Mưa Xa Dần" (upbeat) nếu được chọn ở priority, nhưng ở general filter thì chặn hết
    if (t.includes(kw)) return false;
  }
  // Bỏ các bài quá dài (> 7 phút thường là mashup/nonstop buồn) hoặc quá ngắn (< 90s)
  if (s.duration && (s.duration < 90 || s.duration > 420)) return false;
  if (g === 'thiếu nhi') return false;
  return true;
}

const UNKNOWN_BLACKLIST = [
  'audiobay', 'vmotion', 'múa rối nước', 'mộc gtar', 'pia solo', 'ruby', 'nonhanta',
  'machiot', 'quinf', 'catchellers', 'billis', 'lâu phai', 'tam vinh',
  'cậu phát', 'min min', 'cường sahara', 'hà ny', 'cassano', 'quyết tiến maz',
  'unknown', 'quang chợ lầm'
];

function isKnownArtist(s) {
  const artStr = (s.artists || []).join(' ').toLowerCase();
  if (!artStr || artStr.length < 2) return false;
  for (const b of UNKNOWN_BLACKLIST) {
    if (artStr.includes(b)) return false;
  }
  return true;
}

const vocalSongs = allSongs.filter(s => isVocal(s) && isKnownArtist(s) && isUpbeatAndNotSad(s));

function buildList(id, name, description, priorityMatches, generalFilter, targetCount = 100) {
  const selected = [];
  const seenKeys = new Set();

  function tryAdd(s) {
    if (s && !seenKeys.has(s.key)) {
      seenKeys.add(s.key);
      selected.push(cleanSong(s));
      return true;
    }
    return false;
  }

  // 1. Add priority matches (ưu tiên từ BXH hot)
  for (const [tKw, aKw] of priorityMatches) {
    if (selected.length >= targetCount) break;
    const tLower = tKw.toLowerCase();
    const aLower = aKw ? aKw.toLowerCase() : null;
    const match = vocalSongs.find(s => {
      const t = (s.title || '').toLowerCase();
      const a = (s.artists || []).join(' ').toLowerCase();
      return t.includes(tLower) && (!aLower || a.includes(aLower)) && !seenKeys.has(s.key);
    });
    if (match) {
      tryAdd(match);
    }
  }

  // 2. Add from generalFilter matching theme (ưu tiên bài mới hơn)
  const remaining = vocalSongs
    .filter(s => !seenKeys.has(s.key) && generalFilter(s))
    .sort((a, b) => (b.modifiedAt || 0) - (a.modifiedAt || 0));

  for (const s of remaining) {
    if (selected.length >= targetCount) break;
    tryAdd(s);
  }

  console.log(`✓ [${name}]: Tuyển chọn thành công ${selected.length}/${targetCount} bài hát.`);
  return {
    id,
    name,
    description,
    createdAt: new Date().toISOString(),
    version: '2.6.0',
    songs: selected
  };
}

// =========================================================================
// 1. BXH V-POP SÔI ĐỘNG & VUI NHỘN (100 bài)
// =========================================================================
const priorityVpopFun = [
  ['See Tình', 'Hoàng Thùy Linh'],
  ['Gieo Quẻ', 'Hoàng Thùy Linh'],
  ['Để Mị Nói Cho Mà Nghe', 'Hoàng Thùy Linh'],
  ['Kẻ Cắp Gặp Bà Già', 'Hoàng Thùy Linh'],
  ['Bật Tình Yêu Lên', 'Tăng Duy Tân'],
  ['Dạ Vũ', 'Tăng Duy Tân'],
  ['05 (Không Phai)', 'Tăng Duy Tân'],
  ['Tình Đầu', 'Tăng Duy Tân'],
  ['Em Xinh', 'MONO'],
  ['Sao Hạng A', 'ANH TRAI "SAY HI"'],
  ['BẢNH', 'ANH TRAI "SAY HI"'],
  ['Catch Me If You Can', 'ANH TRAI "SAY HI"'],
  ['Ngáo Ngơ', 'ANH TRAI "SAY HI"'],
  ['I\'m Thinking About You', 'ANH TRAI "SAY HI"'],
  ['Hút', 'ANH TRAI "SAY HI"'],
  ['VỖ TAY', 'EM XINH "SAY HI"'],
  ['ĐÃ XINH LẠI CÒN THÔNG MINH', 'EM XINH "SAY HI"'],
  ['DANCIN\' MY WAY', 'TINH HÀ "SAY HI"'],
  ['MVP (MƯA VỘI PHÓNG)', 'TINH HÀ "SAY HI"'],
  ['tết tình', 'TINH HÀ "SAY HI"'],
  ['Em Của Ngày Hôm Qua', 'Sơn Tùng'],
  ['Nắng Ấm Ngang Qua', 'Sơn Tùng'],
  ['Chúng Ta Không Thuộc Về Nhau', 'Sơn Tùng'],
  ['Thích Em Hơi Nhiều', 'Wren Evans'],
  ['Từng Là', 'Vũ Cát Tường'],
  ['Cưới Thôi', 'Masiu'],
  ['Bống Bống Bang Bang', '365DABAND'],
  ['Một Nhà', 'Da LAB'],
  ['Thanh Xuân', 'Da LAB'],
  ['Gác Lại Âu Lo', 'Da LAB'],
  ['Thức Giấc', 'Da LAB'],
  ['Sáng Đèn', 'Changg'],
  ['Anh Nhà Ở Đâu Thế', 'AMEE'],
  ['Từ Thích Thích Thành Thương Thương', 'AMEE'],
  ['Sao Anh Chưa Về Nhà', 'AMEE'],
  ['Mặt Trời Của Em', 'Phương Ly'],
  ['Anh Là Ngoại Lệ Của Em', 'Phương Ly'],
  ['Hai Phút Hơn', 'Pháo'],
  ['Yêu Là Tha Thu', 'OnlyC'],
  ['Tự Nhiên Cái Tết', 'Bùi Công Nam'],
  ['Ngày Đầu Tiên', 'Đức Phúc'],
  ['Hơn Cả Yêu', 'Đức Phúc'],
  ['Cầu Hôn', 'Văn Mai Hương'],
  ['Hương', 'Văn Mai Hương'],
  ['Nếu Như Anh Đến', 'Văn Mai Hương']
];

const list1 = buildList(
  'playlist-soi-dong-remix',
  '⚡ BXH V-Pop Sôi Động & Vui Nhộn',
  'Bảng xếp hạng 100 ca khúc V-Pop tiết tấu rộn ràng, tươi vui, tràn đầy năng lượng tích cực (Sơn Tùng M-TP, Hoàng Thùy Linh, Tăng Duy Tân, MONO, ANH TRAI "SAY HI", EM XINH "SAY HI", AMEE, Da LAB...). Không nhạc buồn/lofi.',
  priorityVpopFun,
  (s) => {
    const h = (s.sourceHint || '').toLowerCase();
    const a = (s.artists || []).join(' ').toLowerCase();
    const g = (s.genre || '').toLowerCase();
    if (g !== 'nhạc trẻ' && g !== 'pop' && g !== 'electronic/dance') return false;
    return (
      h.includes('sôi động') || h.includes('hè về') || h.includes('say hi') ||
      a.includes('sơn tùng') || a.includes('tăng duy tân') || a.includes('hoàng thùy linh') ||
      a.includes('anh trai') || a.includes('em xinh') || a.includes('tinh hà') ||
      a.includes('amee') || a.includes('da lab') || a.includes('mono') ||
      a.includes('trúc nhân') || a.includes('bùi công nam') || a.includes('min')
    );
  },
  100
);

// =========================================================================
// 2. BXH RAP VIỆT TIẾT TẤU & NĂNG LƯỢNG (100 bài)
// =========================================================================
const priorityRapFun = [
  ['WALK', 'ANH TRAI "SAY HI"'],
  ['Tay-lai Pr0', 'JustaTee'],
  ['Vẫn Lit - Hội Không Nón', 'RAP VIỆT'],
  ['Từ A Đến Z', '24k.Right'],
  ['Vải Thiều', 'Karik'],
  ['CÓ EM VUI', 'RAP VIỆT'],
  ['CỘNG', 'RAP VIỆT'],
  ['Baby Gọi Cho Anh', 'CAPTAIN BOY'],
  ['Một Công Đôi Việc', 'HURRYKNG'],
  ['dỗi ít thôi ôm đê', 'Phúc Du'],
  ['TRAI HỌ VŨ', 'RAP VIỆT'],
  ['Tết Đong Đầy', 'Kay Trần'],
  ['Mượn Rượu Tỏ Tình', 'BigDaddy'],
  ['Tình Yêu Màu Nắng', 'BigDaddy'],
  ['Dân Biển Mà', 'Huỳnh James'],
  ['Mình Cưới Nhau Đi', 'Huỳnh James'],
  ['Quăng Tao Cái Boong', 'Huỳnh James'],
  ['Người Âm Phủ', 'OSAD'],
  ['Yêu Sắc Yếu', 'OSAD'],
  ['Lời Đường Mật', 'HIEUTHUHAI'],
  ['Bật Nhạc Lên', 'HIEUTHUHAI'],
  ['Cua', 'HIEUTHUHAI'],
  ['Vệ Tinh', 'HIEUTHUHAI'],
  ['Xoay Một Vòng', 'HIEUTHUHAI'],
  ['NOLOVE', 'HIEUTHUHAI'],
  ['Mang Tiền Về Cho Mẹ', 'Đen'],
  ['Đi Về Nhà', 'Đen'],
  ['Nấu Ăn Cho Em', 'Đen'],
  ['Một Triệu Like', 'Đen'],
  ['Ta Cứ Đi Cùng Nhau', 'Đen'],
  ['DOC', 'Pháp Kiều'],
  ['Ánh Đèn Sân Khấu', 'Freaky'],
  ['Cung Bọ Cạp', 'Freaky'],
  ['Hề', 'Freaky'],
  ['Take It Easy', 'Liu Grace'],
  ['Do For Love', 'B Ray'],
  ['Mr Say Đắm', '1DEE'],
  ['I Luv U Chucamo', 'Hino']
];

const list2 = buildList(
  'playlist-rap-viet-thinh-hanh',
  '🎤 BXH Rap Việt Tiết Tấu & Năng Lượng',
  'Bảng xếp hạng 100 bản Rap & Hip-Hop Việt flow cuốn, beat căng, hài hước và bùng nổ năng lượng từ Rap Việt, HIEUTHUHAI, JustaTee, Karik, Double2T, BigDaddy, HURRYKNG, Pháp Kiều, Huỳnh James... Không nhạc buồn/lofi.',
  priorityRapFun,
  (s) => {
    const g = (s.genre || '').toLowerCase();
    const a = (s.artists || []).join(' ').toLowerCase();
    const t = (s.title || '').toLowerCase();
    return (
      g === 'rap viet' || g === 'rap việt' ||
      a.includes('rap việt') || a.includes('hieuthuhai') || a.includes('bigdaddy') ||
      a.includes('karik') || a.includes('justatee') || a.includes('hurrykng') ||
      a.includes('double2t') || a.includes('pháp kiều') || a.includes('b ray') ||
      a.includes('huỳnh james') || a.includes('osad') || a.includes('24k.right') ||
      a.includes('phúc du') || a.includes('captain boy') || a.includes('kay trần') ||
      t.includes('rap')
    );
  },
  100
);

// =========================================================================
// 3. BXH REMIX, EDM & PARTY QUẨY HẾT MÌNH (100 bài)
// =========================================================================
const priorityRemixParty = [
  ['Chạy Khỏi Thế Giới Này (Cukak Remix)', 'Da LAB'],
  ['Ngây Thơ (Phong Max Remix)', 'Tăng Duy Tân'],
  ['Lời Đường Mật (Remix)', 'Lyly'],
  ['Gác Lại Âu Lo (Zang Remix)', 'Da LAB'],
  ['Tình Ca Tình Ta (Remix)', 'KIS'],
  ['Anh Đã Lạc Vào (Remix)', 'Green'],
  ['CILU (Cukak Remix)', 'JGKiD'],
  ['Baby I\'m Good (Jsdrmns Remix)', 'Kim Chi Sun'],
  ['Ngọt (Heineken Remix)', 'Quang Minh'],
  ['Đánh Thức Giấc Mơ (Remix Version)', 'Hàn Trương']
];

const list3 = buildList(
  'playlist-party-dance-remix',
  '🔥 BXH Remix, EDM & Party Quẩy Hết Mình',
  'Bảng xếp hạng 100 bản Remix Việt, EDM Festival, Dance & Vinahouse tiết tấu mạnh, khuấy động không khí vui vẻ suốt cả ngày. Tuyệt đối không chứa nhạc buồn hay lofi.',
  priorityRemixParty,
  (s) => {
    const g = (s.genre || '').toLowerCase();
    const t = (s.title || '').toLowerCase();
    const h = (s.sourceHint || '').toLowerCase();
    return (
      g === 'remix việt' || g === 'electronic/dance' ||
      t.includes('remix') || t.includes('edm') || t.includes('dance') ||
      h.includes('remix') || h.includes('sôi động')
    );
  },
  100
);

// Gộp 3 curated playlists (3 x 100 = 300 songs)
const allCuratedPlaylists = [list1, list2, list3];

fs.writeFileSync(
  path.join(__dirname, '../sample-playlists.json'),
  JSON.stringify(allCuratedPlaylists, null, 2) + '\n',
  'utf8'
);

console.log('\n======================================================');
console.log('🎉 ĐÃ TẠO THÀNH CÔNG sample-playlists.json VỚI 3 BXH VUI NHỘN:');
allCuratedPlaylists.forEach((p, idx) => {
  console.log(`  ${idx + 1}. ${p.name} (${p.songs.length} bài)`);
});
console.log(`Tổng số bài hát: ${allCuratedPlaylists.reduce((acc, p) => acc + p.songs.length, 0)} bài.`);
console.log('======================================================\n');
