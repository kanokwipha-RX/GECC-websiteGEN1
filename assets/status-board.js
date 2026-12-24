/* ================= แดชบอร์ดติดตามสถานะหน่วยบริการ GECC 2570 (Status Board) ================= */
(function () {
  const GROUPS = [
    { id: 1, name: 'กลุ่ม 1 งานปกครองอำเภอ' },
    { id: 2, name: 'กลุ่ม 2 งานปกครองอำเภอและอำนวยความเป็นธรรม' },
    { id: 3, name: 'กลุ่ม 3 งานบริการที่ดิน โครงสร้างพื้นฐานและผังเมือง' },
    { id: 4, name: 'กลุ่ม 4 งานกระบวนการยุติธรรม แรงงานและสวัสดิการสังคม' },
    { id: 5, name: 'กลุ่ม 5 งานสาธารณสุขและป้องกันภัย' },
    { id: 6, name: 'กลุ่ม 6 งานบริหารจัดการ คลัง สถิติ ชุมชน วัฒนธรรมและศาสนา' },
    { id: 7, name: 'กลุ่ม 7 งานสาธารณสุข (โรงพยาบาล)' },
    { id: 8, name: 'กลุ่ม 8 งานสาธารณสุข (โรงพยาบาล)' },
    { id: 9, name: 'กลุ่ม 9 งานสาธารณสุข (โรงพยาบาล)' },
    { id: 10, name: 'กลุ่มที่ 10 กลุ่มโรงพยาบาล' }
  ];

  // Official display order & concise names per group (55 units total)
  const UNIT_CATALOG = [
    // กลุ่ม 1 (6)
    { id: 'u01', team: 1, short: 'ปกครอง อ.กันทรลักษ์', full: 'ที่ทำการปกครองอำเภอกันทรลักษ์' },
    { id: 'u02', team: 1, short: 'ปกครอง อ.ขุนหาญ', full: 'ที่ทำการปกครองอำเภอขุนหาญ' },
    { id: 'u03', team: 1, short: 'ปกครอง อ.พยุห์', full: 'ที่ทำการปกครองอำเภอพยุห์' },
    { id: 'u04', team: 1, short: 'ปกครอง อ.โนนคูณ', full: 'ที่ทำการปกครองอำเภอโนนคูณ' },
    { id: 'u05', team: 1, short: 'ปกครอง อ.ห้วยทับทัน', full: 'ที่ทำการปกครองอำเภอห้วยทับทัน' },
    { id: 'u29', team: 1, short: 'ปกครอง อ.เมืองฯ', full: 'ปกครองอำเภอเมืองศรีสะเกษ' },

    // กลุ่ม 2 (6)
    { id: 'u06', team: 2, short: 'ปกครอง อ.อุทุมพรพิสัย', full: 'ที่ทำการปกครองอำเภออุทุมพรพิสัย' },
    { id: 'u07', team: 2, short: 'ปกครอง อ.ราษีไศล', full: 'ที่ทำการปกครองอำเภอราษีไศล' },
    { id: 'u08', team: 2, short: 'ปกครอง อ.เมืองจันทร์', full: 'ที่ทำการปกครองอำเภอเมืองจันทร์' },
    { id: 'u09', team: 2, short: 'ปกครอง อ.บึงบูรพ์', full: 'ที่ทำการปกครองอำเภอบึงบูรพ์' },
    { id: 'u30', team: 2, short: 'สนง.ท้องถิ่นจังหวัด', full: 'ท้องถิ่นจังหวัด' },
    { id: 'u31', team: 2, short: 'ปกครอง อ.โพธิ์ศรีสุวรรณ', full: 'ปกครองโพธิ์ศรีสุวรรณ' },

    // กลุ่ม 3 (5)
    { id: 'u11', team: 3, short: 'สนง.ที่ดิน สาขากันทรารมย์', full: 'สำนักงานที่ดินจังหวัดศรีสะเกษ สาขากันทรารมย์' },
    { id: 'u12', team: 3, short: 'สนง.ที่ดิน สาขากันทรลักษ์', full: 'สำนักงานที่ดินจังหวัดศรีสะเกษ สาขากันทรลักษ์' },
    { id: 'u13', team: 3, short: 'สนง.ที่ดิน สาขาอุทุมพรพิสัย', full: 'สำนักงานที่ดินจังหวัดศรีสะเกษ สาขาอุทุมพรพิสัย' },
    { id: 'u14', team: 3, short: 'สนง.โยธาธิการและผังเมือง', full: 'สำนักงานโยธาธิการและผังเมืองจังหวัดศรีสะเกษ' },
    { id: 'u24', team: 3, short: 'สนง.คลังจังหวัด', full: 'สำนักงานคลังจังหวัดศรีสะเกษ' },

    // กลุ่ม 4 (5 — ตัด สนง.ยุติธรรมจังหวัดออก)
    { id: 'u17', team: 4, short: 'สนง.จัดหางานจังหวัด', full: 'สำนักงานจัดหางานจังหวัดศรีสะเกษ' },
    { id: 'u16', team: 4, short: 'สนง.คุมประพฤติจังหวัด', full: 'สำนักงานคุมประพฤติจังหวัดศรีสะเกษ' },
    { id: 'u18', team: 4, short: 'สนง.สวัสดิการฯ แรงงาน', full: 'สำนักงานสวัสดิการและคุ้มครองแรงงานจังหวัดศรีสะเกษ' },
    { id: 'u19', team: 4, short: 'สนง.พัฒนาสังคมฯ จังหวัด', full: 'สำนักงานพัฒนาสังคมและความมั่นคงของมนุษย์จังหวัดศรีสะเกษ' },
    { id: 'u32', team: 4, short: 'สนง.แรงงานจังหวัด', full: 'สำนักงานแรงงานจังหวัดศรีสะเกษ' },

    // กลุ่ม 5 (6)
    { id: 'u20', team: 5, short: 'โรงพยาบาลราษีไศล', full: 'โรงพยาบาลราษีไศล' },
    { id: 'u22', team: 5, short: 'รพ.สต.บ้านม่วงแยก', full: 'โรงพยาบาลส่งเสริมสุขภาพตำบลบ้านม่วงแยก' },
    { id: 'u21', team: 5, short: 'รพ.สต.ทับทิมสยาม 07', full: 'โรงพยาบาลส่งเสริมสุขภาพตำบลบ้านทับทิมสยาม 07' },
    { id: 'u15', team: 5, short: 'เรือนจำจังหวัด', full: 'เรือนจำจังหวัดศรีสะเกษ' },
    { id: 'u36', team: 5, short: 'สถานีรถไฟศรีสะเกษ', full: 'สถานีรถไฟศรีสะเกษ' },
    { id: 'u35', team: 5, short: 'รพ.สต.สำโรงเกียรติ', full: 'โรงพยาบาลส่งเสริมสุขภาพตำบลบ้านสำโรงเกียรติ' },

    // กลุ่ม 6 (7)
    { id: 'u10', team: 6, short: 'ศูนย์ดำรงธรรมจังหวัด', full: 'ศูนย์ดำรงธรรมจังหวัดศรีสะเกษ' },
    { id: 'u28', team: 6, short: 'สนง.พระพุทธศาสนาจังหวัด', full: 'สำนักงานพระพุทธศาสนาจังหวัดศรีสะเกษ' },
    { id: 'u33', team: 6, short: 'สนง.สรรพากรพื้นที่ศรีสะเกษ', full: 'สำนักงานสรรพากรพื้นที่ศรีสะเกษ' },
    { id: 'u23', team: 6, short: 'สนง.ป้องกันฯ สาธารณภัย', full: 'สำนักงานป้องกันและบรรเทาสาธารณภัยจังหวัดศรีสะเกษ' },
    { id: 'u27', team: 6, short: 'สนง.วัฒนธรรมจังหวัด', full: 'สำนักงานวัฒนธรรมจังหวัดศรีสะเกษ' },
    { id: 'u25', team: 6, short: 'สนง.สถิติจังหวัด', full: 'สำนักงานสถิติจังหวัดศรีสะเกษ' },
    { id: 'u26', team: 6, short: 'สนง.พัฒนาชุมชนจังหวัด', full: 'สำนักงานพัฒนาชุมชนจังหวัดศรีสะเกษ' },

    // กลุ่ม 7 (5)
    { id: 'h18', team: 7, short: 'รพ.เมืองจันทร์', full: 'โรงพยาบาลเมืองจันทร์' },
    { id: 'h11', team: 7, short: 'รพ.บึงบูรพ์', full: 'โรงพยาบาลบึงบูรพ์' },
    { id: 'h03', team: 7, short: 'รพ.กันทรารมย์', full: 'โรงพยาบาลกันทรารมย์' },
    { id: 'h08', team: 7, short: 'รพ.ขุนหาญ', full: 'โรงพยาบาลขุนหาญ' },
    { id: 'h02', team: 7, short: 'รพ.ยางชุมน้อย', full: 'โรงพยาบาลยางชุมน้อย' },

    // กลุ่ม 8 (5)
    { id: 'h17', team: 8, short: 'รพ.ภูสิงห์', full: 'โรงพยาบาลภูสิงห์' },
    { id: 'h15', team: 8, short: 'รพ.น้ำเกลี้ยง', full: 'โรงพยาบาลน้ำเกลี้ยง' },
    { id: 'h16', team: 8, short: 'รพ.วังหิน', full: 'โรงพยาบาลวังหิน' },
    { id: 'h13', team: 8, short: 'รพ.โนนคูณ', full: 'โรงพยาบาลโนนคูณ' },
    { id: 'h01', team: 8, short: 'รพ.ศรีสะเกษ (รพ.ศูนย์)', full: 'โรงพยาบาลศรีสะเกษ (โรงพยาบาลศูนย์)' },

    // กลุ่ม 9 (5)
    { id: 'h05', team: 9, short: 'รพ.ขุขันธ์', full: 'โรงพยาบาลขุขันธ์' },
    { id: 'h12', team: 9, short: 'รพ.ห้วยทับทัน', full: 'โรงพยาบาลห้วยทับทัน' },
    { id: 'h06', team: 9, short: 'รพ.ไพรบึง', full: 'โรงพยาบาลไพรบึง' },
    { id: 'h19', team: 9, short: 'รพ.เบญจลักษ์', full: 'โรงพยาบาลเบญจลักษ์เฉลิมพระเกียรติ ๘๐ พรรษา' },
    { id: 'h22', team: 9, short: 'รพ.ศิลาลาด', full: 'โรงพยาบาลศิลาลาด' },

    // กลุ่มที่ 10 (5)
    { id: 'h14', team: 10, short: 'โรงพยาบาลศรีรัตนะ', full: 'โรงพยาบาลศรีรัตนะ' },
    { id: 'h07', team: 10, short: 'โรงพยาบาลปรางค์กู่', full: 'โรงพยาบาลปรางค์กู่' },
    { id: 'h20', team: 10, short: 'โรงพยาบาลพยุห์', full: 'โรงพยาบาลพยุห์' },
    { id: 'h21', team: 10, short: 'โรงพยาบาลโพธิ์ศรีสุวรรณ', full: 'โรงพยาบาลโพธิ์ศรีสุวรรณ' },
    { id: 'h10', team: 10, short: 'โรงพยาบาลอุทุมพรพิสัย', full: 'โรงพยาบาลอุทุมพรพิสัย' }
  ];

  // เกณฑ์ 6 สีมาตรฐาน:
  // green  (เขียว ✅)        = กดส่งแล้ว
  // lime   (เหลืองอ่อน 🟡)   = รอส่งใบสมัคร
  // orange (ส้ม ⏳)          = อยู่ระหว่างดำเนินการ
  // yellow (เหลือง 🔰)       = ตรวจแล้วรอแก้ไข
  // red    (แดง ⛔)          = ยังไม่ดำเนินการ
  // gray   (เทา ⚪)          = ส่งเอง
  const SEED_OVERRIDES = {
    // กลุ่ม 1 (6)
    u01: { tone: 'green',  note: 'กดส่งแล้ว' },
    u02: { tone: 'lime',   note: 'รอส่งใบสมัคร' },
    u03: { tone: 'lime',   note: 'รอส่งใบสมัคร' },
    u04: { tone: 'green',  note: 'กดส่งแล้ว' },
    u05: { tone: 'lime',   note: 'รอส่งใบสมัคร' },
    u29: { tone: 'lime',   note: 'รอส่งใบสมัคร' },
    // กลุ่ม 2 (6)
    u06: { tone: 'yellow', note: 'ตรวจแล้วรอแก้ไข' },
    u07: { tone: 'red',    note: 'ยังไม่ดำเนินการ' },
    u08: { tone: 'green',  note: 'กดส่งแล้ว' },
    u09: { tone: 'orange', note: 'อยู่ระหว่างดำเนินการ' },
    u30: { tone: 'orange', note: 'อยู่ระหว่างดำเนินการ' },
    u31: { tone: 'green',  note: 'กดส่งแล้ว' },
    // กลุ่ม 3 (5)
    u11: { tone: 'lime',   note: 'รอส่งใบสมัคร' },
    u12: { tone: 'lime',   note: 'รอส่งใบสมัคร' },
    u13: { tone: 'lime',   note: 'รอส่งใบสมัคร' },
    u14: { tone: 'lime',   note: 'รอส่งใบสมัคร' },
    u24: { tone: 'lime',   note: 'รอส่งใบสมัคร' },
    // กลุ่ม 4 (5)
    u17: { tone: 'green',  note: 'กดส่งแล้ว' },
    u16: { tone: 'orange', note: 'อยู่ระหว่างดำเนินการ' },
    u18: { tone: 'orange', note: 'อยู่ระหว่างดำเนินการ' },
    u19: { tone: 'orange', note: 'อยู่ระหว่างดำเนินการ' },
    u32: { tone: 'orange', note: 'อยู่ระหว่างดำเนินการ' },
    // กลุ่ม 5 (6)
    u20: { tone: 'yellow', note: 'ตรวจแล้วรอแก้ไข' },
    u22: { tone: 'yellow', note: 'ตรวจแล้วรอแก้ไข' },
    u21: { tone: 'yellow', note: 'ตรวจแล้วรอแก้ไข' },
    u15: { tone: 'yellow', note: 'ตรวจแล้วรอแก้ไข' },
    u36: { tone: 'gray',   note: 'ส่งเอง' },
    u35: { tone: 'red',    note: 'ยังไม่ดำเนินการ' },
    // กลุ่ม 6 (7)
    u10: { tone: 'green',  note: 'กดส่งแล้ว' },
    u28: { tone: 'green',  note: 'กดส่งแล้ว' },
    u33: { tone: 'green',  note: 'กดส่งแล้ว' },
    u23: { tone: 'green',  note: 'กดส่งแล้ว' },
    u27: { tone: 'green',  note: 'กดส่งแล้ว' },
    u25: { tone: 'green',  note: 'กดส่งแล้ว' },
    u26: { tone: 'green',  note: 'กดส่งแล้ว' },
    // กลุ่ม 7 (5)
    h18: { tone: 'lime',   note: 'รอส่งใบสมัคร' },
    h11: { tone: 'lime',   note: 'รอส่งใบสมัคร' },
    h03: { tone: 'yellow', note: 'ตรวจแล้วรอแก้ไข' },
    h08: { tone: 'yellow', note: 'ตรวจแล้วรอแก้ไข' },
    h02: { tone: 'orange', note: 'อยู่ระหว่างดำเนินการ' },
    // กลุ่ม 8 (5)
    h17: { tone: 'yellow', note: 'ตรวจแล้วรอแก้ไข' },
    h15: { tone: 'yellow', note: 'ตรวจแล้วรอแก้ไข' },
    h16: { tone: 'yellow', note: 'ตรวจแล้วรอแก้ไข' },
    h13: { tone: 'yellow', note: 'ตรวจแล้วรอแก้ไข' },
    h01: { tone: 'yellow', note: 'ตรวจแล้วรอแก้ไข' },
    // กลุ่ม 9 (5)
    h05: { tone: 'green',  note: 'กดส่งแล้ว' },
    h12: { tone: 'lime',   note: 'รอส่งใบสมัคร' },
    h06: { tone: 'lime',   note: 'รอส่งใบสมัคร' },
    h19: { tone: 'red',    note: 'ยังไม่ดำเนินการ' },
    h22: { tone: 'red',    note: 'ยังไม่ดำเนินการ' },
    // กลุ่ม 10 (5)
    h14: { tone: 'gray',   note: 'ส่งเอง' },
    h07: { tone: 'yellow', note: 'ตรวจแล้วรอแก้ไข' },
    h20: { tone: 'yellow', note: 'ตรวจแล้วรอแก้ไข' },
    h21: { tone: 'yellow', note: 'ตรวจแล้วรอแก้ไข' },
    h10: { tone: 'yellow', note: 'ตรวจแล้วรอแก้ไข' }
  };

  const REMOVED_IDS = new Set(['u34']);
  const ICON = { green: '✅', lime: '🟡', orange: '⏳', yellow: '🔰', red: '⛔', gray: '⚪' };

  function normalizeTone(t) {
    if (t === 'green' || t === 'lime' || t === 'orange' || t === 'yellow' || t === 'red' || t === 'gray') return t;
    if (t === 'wait') return 'orange';
    if (t === 'amber') return 'yellow';
    return 'red';
  }

  const state = {
    scope: 'all',      // 'all' | 'g1-6' | 'g7-10'
    kpiFilter: 'all',  // 'all' | 'green' | 'lime' | 'orange' | 'yellow' | 'red'
    query: '',
    overrides: { ...SEED_OVERRIDES },
    loadedFromServer: false,
    loadingServer: false,
    editingId: null,
    draftTone: 'green'
  };

  function safeEsc(s) {
    if (typeof esc === 'function') return esc(s);
    return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function notify(msg, isErr) {
    if (typeof toast === 'function') toast(msg, !!isErr);
  }

  function canEditUnit(teamId) {
    if (typeof S === 'undefined' || !S) return false;
    if (S.coord || S.allGroups) return true;
    if (S.role === 'mentor' && Number(S.team) === Number(teamId)) return true;
    return false;
  }

  function deriveLiveStatus(u) {
    const ov = state.overrides[u.id];
    if (ov && ov.tone) {
      return { tone: normalizeTone(ov.tone), note: String(ov.note ?? '').trim() };
    }

    const pu = Array.isArray(window.GECC_PUBLIC_UNITS)
      ? window.GECC_PUBLIC_UNITS.find(x => x.id === u.id)
      : null;
    const a = window.DB?.assess?.[u.id];

    const wf = a?.wf?.status || pu?.workflow || pu?.criteria?.wfStatus || 'draft';
    let physCount = 0;
    if (pu && typeof pu.physCount === 'number') physCount = pu.physCount;
    else if (a && Array.isArray(a.phys)) physCount = a.phys.filter(v => v === true).length;

    if (wf === 'returned') return { tone: 'yellow', note: 'ตรวจแล้วรอแก้ไข' };
    if (wf === 'reviewed') {
      return physCount >= 15
        ? { tone: 'lime', note: 'รอส่งใบสมัคร' }
        : { tone: 'orange', note: 'อยู่ระหว่างดำเนินการ' };
    }
    if (wf === 'submitted') {
      return physCount >= 15
        ? { tone: 'lime', note: 'รอส่งใบสมัคร' }
        : { tone: 'orange', note: 'อยู่ระหว่างดำเนินการ' };
    }
    return { tone: 'red', note: 'ยังไม่ดำเนินการ' };
  }

  function getResolvedUnits() {
    const knownIds = new Set(UNIT_CATALOG.map(u => u.id));
    const extras = [];
    const sourceUnits = (window.DB?.units?.length ? window.DB.units : (window.GECC_PUBLIC_UNITS || []));
    sourceUnits.forEach(u => {
      if (u && u.id && !knownIds.has(u.id) && !REMOVED_IDS.has(u.id)) {
        knownIds.add(u.id);
        extras.push({
          id: u.id,
          team: Number(u.team) || 1,
          short: typeof shortUnit === 'function' ? shortUnit(u.name || u.id) : (u.name || u.id),
          full: u.name || u.id
        });
      }
    });
    return [...UNIT_CATALOG, ...extras].map(u => {
      const st = deriveLiveStatus(u);
      return { ...u, tone: st.tone, note: st.note };
    });
  }

  function pillText(u) {
    const n = (u.note || '').trim();
    if (!n) return '';
    if (n === 'กดส่งแล้ว') return 'กดส่งแล้ว ✓';
    return n;
  }

  function buildLineSummary(allUnits, teamId) {
    const gs = teamId
      ? GROUPS.filter(g => g.id === teamId)
      : GROUPS.filter(g => (state.scope === 'g1-6' ? g.id <= 6 : state.scope === 'g7-10' ? g.id >= 7 : true));
    return gs.map(g => {
      const list = allUnits.filter(u => u.team === g.id);
      const lines = list.map((u, i) => `${ICON[u.tone]} ${i + 1}. ${u.short}${u.note ? ' : ' + u.note : ''}`);
      return `กลุ่ม${g.id}\n${lines.join('\n')}`;
    }).join('\n\n');
  }

  async function copyLineText(txt, label) {
    try {
      await navigator.clipboard.writeText(txt);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = txt;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    notify(`คัดลอก "${label}" แล้ว พร้อมวางส่งใน LINE`);
  }

  function renderInnerHTML() {
    const allUnits = getResolvedUnits();
    const scoped = allUnits.filter(u => {
      if (state.scope === 'g1-6') return u.team <= 6;
      if (state.scope === 'g7-10') return u.team >= 7;
      return true;
    });

    const N = scoped.length || 1;
    const gCnt = scoped.filter(u => u.tone === 'green').length;
    const lCnt = scoped.filter(u => u.tone === 'lime').length;
    const oCnt = scoped.filter(u => u.tone === 'orange').length;
    const yCnt = scoped.filter(u => u.tone === 'yellow').length;
    const rCnt = scoped.filter(u => u.tone === 'red').length;
    const grCnt = scoped.filter(u => u.tone === 'gray').length;
    const g16Count = allUnits.filter(u => u.team <= 6).length;
    const g710Count = allUnits.filter(u => u.team >= 7).length;

    const filtered = scoped.filter(u => {
      if (state.kpiFilter !== 'all' && u.tone !== state.kpiFilter) return false;
      if (state.query) {
        const q = state.query.toLowerCase();
        const hay = `${u.short} ${u.full} ${u.note} กลุ่ม${u.team}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const visibleGroups = GROUPS.filter(g => {
      if (state.scope === 'g1-6' && g.id > 6) return false;
      if (state.scope === 'g7-10' && g.id < 7) return false;
      return true;
    });

    const cardsHtml = visibleGroups.map(g => {
      const allInGroup = allUnits.filter(u => u.team === g.id);
      const list = filtered.filter(u => u.team === g.id);
      if ((state.query || state.kpiFilter !== 'all') && list.length === 0) return '';

      const grpSent = allInGroup.filter(u => u.tone === 'green').length;
      const grpLime = allInGroup.filter(u => u.tone === 'lime').length;
      const grpOrange = allInGroup.filter(u => u.tone === 'orange').length;
      const grpYellow = allInGroup.filter(u => u.tone === 'yellow').length;
      const grpRed = allInGroup.filter(u => u.tone === 'red').length;
      const grpGray = allInGroup.filter(u => u.tone === 'gray').length;
      const editable = canEditUnit(g.id);

      const subParts = [`✅ ส่งแล้ว ${grpSent}/${allInGroup.length}`];
      if (grpLime > 0) subParts.push(`🟡 รอส่ง ${grpLime}`);
      if (grpOrange > 0) subParts.push(`⏳ ดำเนินการ ${grpOrange}`);
      if (grpYellow > 0) subParts.push(`🔰 รอแก้ไข ${grpYellow}`);
      if (grpRed > 0) subParts.push(`⛔ แดง ${grpRed}`);
      if (grpGray > 0) subParts.push(`⚪ ส่งเอง ${grpGray}`);

      return `
        <article class="sb-card">
          <div class="sb-card-head">
            <div style="min-width:0">
              <h3 class="sb-card-title">${safeEsc(g.name)}</h3>
              <p class="sb-card-sub sb-tnum">${subParts.join(' · ')}</p>
            </div>
            <button type="button" class="sb-copy-grp sb-no-print" data-sb-copy-group="${g.id}" title="คัดลอกสรุปกลุ่มที่ ${g.id} ส่ง LINE">📋</button>
          </div>
          <div class="sb-card-body">
            ${list.map(u => {
              const idx = allInGroup.findIndex(x => x.id === u.id) + 1;
              const pText = pillText(u);
              const badge = pText
                ? `<span class="sb-pill ${u.tone}">${safeEsc(pText)}</span>`
                : '';
              const titleAttr = editable
                ? `${u.full} (คลิกเพื่อแก้ไขสถานะ)`
                : u.full;
              return `
                <button type="button"
                  class="sb-row tone-${u.tone} ${editable ? 'is-editable' : 'is-readonly'}"
                  ${editable ? `data-sb-edit="${safeEsc(u.id)}"` : ''}
                  title="${safeEsc(titleAttr)}">
                  <span class="sb-row-left">
                    <span class="sb-ico" aria-hidden="true">${ICON[u.tone]}</span>
                    <span class="sb-idx sb-tnum">${idx}.</span>
                    <span class="sb-name">${safeEsc(u.short)}</span>
                  </span>
                  ${badge}
                </button>
              `;
            }).join('')}
          </div>
        </article>
      `;
    }).join('');

    const canEditAny = (typeof S !== 'undefined' && S && (S.coord || S.allGroups || S.role === 'mentor'));

    return `
      <div class="sb-kpis" role="group" aria-label="สรุปจำนวนหน่วยบริการตามสีสถานะ">
        <button type="button" class="sb-kpi kpi-green ${state.kpiFilter === 'green' ? 'is-active' : ''}" data-sb-kpi="green" title="คลิกเพื่อกรองเฉพาะหน่วยที่กดส่งแล้ว (คลิกซ้ำเพื่อดูทั้งหมด)">
          <div class="sb-kpi-top">
            <span class="sb-kpi-val sb-tnum">${gCnt}/${scoped.length}</span>
            <span class="sb-kpi-pct sb-tnum">(${Math.round((gCnt / N) * 100)}%)</span>
            <span class="sb-kpi-ico">✅</span>
          </div>
          <div class="sb-kpi-lbl">กดส่งแล้ว (เขียว)</div>
        </button>

        <button type="button" class="sb-kpi kpi-lime ${state.kpiFilter === 'lime' ? 'is-active' : ''}" data-sb-kpi="lime" title="คลิกเพื่อกรองเฉพาะหน่วยรอส่งใบสมัคร (คลิกซ้ำเพื่อดูทั้งหมด)">
          <div class="sb-kpi-top">
            <span class="sb-kpi-val sb-tnum">${lCnt}/${scoped.length}</span>
            <span class="sb-kpi-pct lime sb-tnum">(${Math.round((lCnt / N) * 100)}%)</span>
            <span class="sb-kpi-ico">🟡</span>
          </div>
          <div class="sb-kpi-lbl">รอส่งใบสมัคร (เหลืองอ่อน)</div>
        </button>

        <button type="button" class="sb-kpi kpi-orange ${state.kpiFilter === 'orange' ? 'is-active' : ''}" data-sb-kpi="orange" title="คลิกเพื่อกรองเฉพาะหน่วยที่อยู่ระหว่างดำเนินการ (คลิกซ้ำเพื่อดูทั้งหมด)">
          <div class="sb-kpi-top">
            <span class="sb-kpi-val sb-tnum">${oCnt}/${scoped.length}</span>
            <span class="sb-kpi-pct orange sb-tnum">(${Math.round((oCnt / N) * 100)}%)</span>
            <span class="sb-kpi-ico">⏳</span>
          </div>
          <div class="sb-kpi-lbl">อยู่ระหว่างดำเนินการ (ส้ม)</div>
        </button>

        <button type="button" class="sb-kpi kpi-yellow ${state.kpiFilter === 'yellow' ? 'is-active' : ''}" data-sb-kpi="yellow" title="คลิกเพื่อกรองเฉพาะหน่วยตรวจแล้วรอแก้ไข (คลิกซ้ำเพื่อดูทั้งหมด)">
          <div class="sb-kpi-top">
            <span class="sb-kpi-val sb-tnum">${yCnt}/${scoped.length}</span>
            <span class="sb-kpi-pct yellow sb-tnum">(${Math.round((yCnt / N) * 100)}%)</span>
            <span class="sb-kpi-ico">🔰</span>
          </div>
          <div class="sb-kpi-lbl">ตรวจแล้วรอแก้ไข (เหลือง)</div>
        </button>

        <button type="button" class="sb-kpi kpi-red ${state.kpiFilter === 'red' ? 'is-active' : ''}" data-sb-kpi="red" title="คลิกเพื่อกรองเฉพาะหน่วยยังไม่ดำเนินการ (คลิกซ้ำเพื่อดูทั้งหมด)">
          <div class="sb-kpi-top">
            <span class="sb-kpi-val sb-tnum">${rCnt}/${scoped.length}</span>
            <span class="sb-kpi-pct red sb-tnum">(${Math.round((rCnt / N) * 100)}%)</span>
            <span class="sb-kpi-ico">⛔</span>
          </div>
          <div class="sb-kpi-lbl">ยังไม่ดำเนินการ (แดง)</div>
        </button>

        <button type="button" class="sb-kpi kpi-gray ${state.kpiFilter === 'gray' ? 'is-active' : ''}" data-sb-kpi="gray" title="คลิกเพื่อกรองเฉพาะหน่วยส่งเอง (คลิกซ้ำเพื่อดูทั้งหมด)">
          <div class="sb-kpi-top">
            <span class="sb-kpi-val sb-tnum">${grCnt}/${scoped.length}</span>
            <span class="sb-kpi-pct gray sb-tnum">(${Math.round((grCnt / N) * 100)}%)</span>
            <span class="sb-kpi-ico">⚪</span>
          </div>
          <div class="sb-kpi-lbl">ส่งเอง (เทา)</div>
        </button>
      </div>

      <div class="sb-bar">
        <div class="sb-bar-row">
          <div class="sb-legend">
            <span class="sb-legend-title">เกณฑ์สีสถานะ:</span>
            <span class="sb-legend-item"><span class="sb-sw green"></span>✅ <strong>เขียว</strong> กดส่งแล้ว</span>
            <span class="sb-legend-item"><span class="sb-sw lime"></span>🟡 <strong>เหลืองอ่อน</strong> รอส่งใบสมัคร</span>
            <span class="sb-legend-item"><span class="sb-sw orange"></span>⏳ <strong>ส้ม</strong> อยู่ระหว่างดำเนินการ</span>
            <span class="sb-legend-item"><span class="sb-sw yellow"></span>🔰 <strong>เหลือง</strong> ตรวจแล้วรอแก้ไข</span>
            <span class="sb-legend-item"><span class="sb-sw red"></span>⛔ <strong>แดง</strong> ยังไม่ดำเนินการ</span>
            <span class="sb-legend-item"><span class="sb-sw gray"></span>⚪ <strong>เทา</strong> ส่งเอง</span>
            ${state.kpiFilter !== 'all' ? '<button type="button" class="sb-scope-btn" data-sb-kpi="all">แสดงทุกสถานะ</button>' : ''}
          </div>
          <div class="sb-controls sb-no-print">
            <button type="button" class="sb-scope-btn ${state.scope === 'all' ? 'is-active' : ''}" data-sb-scope="all">ทุกกลุ่ม (${allUnits.length})</button>
            <button type="button" class="sb-scope-btn ${state.scope === 'g1-6' ? 'is-active' : ''}" data-sb-scope="g1-6">กลุ่ม 1–6 (${g16Count} · จอ 3×2)</button>
            <button type="button" class="sb-scope-btn ${state.scope === 'g7-10' ? 'is-active' : ''}" data-sb-scope="g7-10">กลุ่ม 7–10 รพ. (${g710Count})</button>
          </div>
        </div>

        <div class="sb-bar-row">
          <div class="sb-legend">
            <span class="sb-legend-title">ป้ายสถานะ:</span>
            <span class="sb-pill green">กดส่งแล้ว ✓</span>
            <span class="sb-pill lime">รอส่งใบสมัคร</span>
            <span class="sb-pill orange">อยู่ระหว่างดำเนินการ</span>
            <span class="sb-pill yellow">ตรวจแล้วรอแก้ไข</span>
            <span class="sb-pill red">ยังไม่ดำเนินการ</span>
            <span class="sb-pill gray">ส่งเอง</span>
          </div>
          <div class="sb-controls sb-no-print">
            <input type="search" class="sb-search" data-sb-search value="${safeEsc(state.query)}" placeholder="ค้นหาหน่วย / สถานะ..." aria-label="ค้นหาหน่วยบริการหรือสถานะ">
            <button type="button" class="sb-copy-all" data-sb-copy-all>📋 คัดลอกส่ง LINE</button>
          </div>
        </div>
      </div>

      <div class="sb-grid">
        ${cardsHtml || '<div class="sb-empty">ไม่พบหน่วยบริการที่ตรงกับเงื่อนไขการค้นหา</div>'}
      </div>

      <div class="sb-foot sb-no-print">
        <span>${canEditAny ? '💡 MENTOR / ผู้ประสานงาน: คลิกที่แถวหน่วยบริการเพื่อแก้ไขสีสถานะและข้อความต่อท้ายได้ทันที' : '📌 อัปเดตสถานะล่าสุดจากทีม MENTOR และระบบติดตาม GECC จังหวัดศรีสะเกษ'}</span>
        <span>กดปุ่ม <strong>📋</strong> ที่หัวการ์ดแต่ละกลุ่มเพื่อคัดลอกสรุปส่ง LINE</span>
      </div>
    `;
  }

  function rerenderBoard() {
    const root = document.getElementById('gecc-status-board');
    if (!root) return;
    const activeEl = document.activeElement;
    const isSearchFocused = activeEl && activeEl.matches && activeEl.matches('[data-sb-search]');
    const selStart = isSearchFocused ? activeEl.selectionStart : null;
    root.innerHTML = renderInnerHTML();
    if (isSearchFocused) {
      const inp = root.querySelector('[data-sb-search]');
      if (inp) {
        inp.focus();
        if (selStart !== null) inp.setSelectionRange(selStart, selStart);
      }
    }
  }

  async function fetchServerOverrides() {
    if (!window.GECC_SERVER || state.loadingServer) return;
    state.loadingServer = true;
    try {
      const url = typeof window.GECCClient?.request === 'function'
        ? null
        : 'api/index.php?route=public/status-board';
      const data = url
        ? await fetch(url, { credentials: 'same-origin' }).then(r => r.ok ? r.json() : null)
        : await window.GECCClient.request('/api/public/status-board');
      if (data && data.statusBoard && typeof data.statusBoard === 'object') {
        state.overrides = { ...SEED_OVERRIDES, ...data.statusBoard };
        state.loadedFromServer = true;
        rerenderBoard();
      }
    } catch (_) {
      // Fallback silently to seed overrides + live public units
    } finally {
      state.loadingServer = false;
    }
  }

  function closeModal() {
    const old = document.getElementById('sb-edit-modal');
    if (old) old.remove();
    state.editingId = null;
  }

  function openEditModal(uid) {
    const allUnits = getResolvedUnits();
    const u = allUnits.find(x => x.id === uid);
    if (!u || !canEditUnit(u.team)) return;
    const g = GROUPS.find(x => x.id === u.team);
    closeModal();
    state.editingId = uid;
    state.draftTone = u.tone;

    const wrap = document.createElement('div');
    wrap.id = 'sb-edit-modal';
    wrap.className = 'sb-modal-backdrop';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.innerHTML = `
      <div class="sb-modal">
        <div class="sb-modal-head">
          <div>
            <p class="sb-modal-grp">${safeEsc(g ? g.name : 'กลุ่ม ' + u.team)}</p>
            <h3 class="sb-modal-title">${safeEsc(u.full)}</h3>
          </div>
          <button type="button" class="sb-modal-x" data-sb-modal-close aria-label="ปิด">✕</button>
        </div>

        <label class="sb-modal-label">1. เลือกสีและเครื่องหมายสถานะ</label>
        <div class="sb-pick-grid">
          ${[
            ['green',  '✅', 'เขียว'],
            ['lime',   '🟡', 'เหลืองอ่อน'],
            ['orange', '⏳', 'ส้ม'],
            ['yellow', '🔰', 'เหลือง'],
            ['red',    '⛔', 'แดง'],
            ['gray',   '⚪', 'เทา']
          ].map(([k, ico, lbl]) => `
            <button type="button" class="sb-pick-btn ${state.draftTone === k ? 'is-selected' : ''}" data-sb-pick="${k}">
              <span>${ico}</span>${lbl}
            </button>
          `).join('')}
        </div>

        <label class="sb-modal-label" for="sb-note-input">2. ข้อความสถานะด้านหลัง (เว้นว่างได้)</label>
        <input id="sb-note-input" class="sb-modal-inp" type="text" maxlength="80" value="${safeEsc(u.note || '')}" placeholder="เช่น กดส่งแล้ว, รอส่งใบสมัคร, อยู่ระหว่างดำเนินการ, ส่งเอง">

        <div class="sb-chips">
          ${[
            ['กดส่งแล้ว', 'green'],
            ['รอส่งใบสมัคร', 'lime'],
            ['อยู่ระหว่างดำเนินการ', 'orange'],
            ['ตรวจแล้วรอแก้ไข', 'yellow'],
            ['ยังไม่ดำเนินการ', 'red'],
            ['ส่งเอง', 'gray'],
            ['ล้างข้อความ', '']
          ].map(([txt, t]) => `
            <button type="button" class="sb-chip" data-sb-chip="${safeEsc(txt === 'ล้างข้อความ' ? '' : txt)}" data-sb-chip-tone="${t}">${safeEsc(txt)}</button>
          `).join('')}
        </div>

        <div class="sb-modal-actions">
          <button type="button" class="sb-btn-cancel" data-sb-modal-close>ยกเลิก</button>
          <button type="button" class="sb-btn-save" data-sb-modal-save>บันทึกสถานะ</button>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
    const inp = document.getElementById('sb-note-input');
    if (inp) inp.focus();
  }

  async function saveModalEdit(saveBtn) {
    const uid = state.editingId;
    if (!uid) return;
    const inp = document.getElementById('sb-note-input');
    const note = inp ? inp.value.trim() : '';
    const tone = state.draftTone;

    if (saveBtn) {
      saveBtn.disabled = true;
      saveBtn.textContent = 'กำลังบันทึก...';
    }

    try {
      if (window.GECC_SERVER && typeof window.GECCClient?.request === 'function') {
        const res = await window.GECCClient.request('/api/status-board', {
          method: 'PUT',
          body: JSON.stringify({ unitId: uid, tone, note })
        });
        if (res && res.statusBoard) {
          state.overrides = { ...SEED_OVERRIDES, ...res.statusBoard };
        } else {
          state.overrides[uid] = { tone, note };
        }
      } else {
        state.overrides[uid] = { tone, note };
      }
      closeModal();
      rerenderBoard();
      notify(`บันทึกสถานะ ${ICON[tone]}${note ? ' : ' + note : ''} เรียบร้อยแล้ว`);
    } catch (err) {
      notify(err?.message || 'บันทึกสถานะไม่สำเร็จ', true);
      if (saveBtn) {
        saveBtn.disabled = false;
        saveBtn.textContent = 'บันทึกสถานะ';
      }
    }
  }

  // Event delegation (bound once globally)
  if (!window.__GECC_SB_BOUND) {
    window.__GECC_SB_BOUND = true;

    document.addEventListener('click', (e) => {
      const kpiBtn = e.target.closest('[data-sb-kpi]');
      if (kpiBtn) {
        const next = kpiBtn.dataset.sbKpi;
        state.kpiFilter = (state.kpiFilter === next && next !== 'all') ? 'all' : next;
        rerenderBoard();
        return;
      }

      const scopeBtn = e.target.closest('[data-sb-scope]');
      if (scopeBtn) {
        state.scope = scopeBtn.dataset.sbScope;
        rerenderBoard();
        return;
      }

      const copyGrp = e.target.closest('[data-sb-copy-group]');
      if (copyGrp) {
        const gid = Number(copyGrp.dataset.sbCopyGroup);
        copyLineText(buildLineSummary(getResolvedUnits(), gid), `กลุ่มที่ ${gid}`);
        return;
      }

      if (e.target.closest('[data-sb-copy-all]')) {
        copyLineText(buildLineSummary(getResolvedUnits(), 0), 'สรุปสถานะทั้งหมด');
        return;
      }

      const editBtn = e.target.closest('[data-sb-edit]');
      if (editBtn) {
        openEditModal(editBtn.dataset.sbEdit);
        return;
      }

      const pickBtn = e.target.closest('[data-sb-pick]');
      if (pickBtn) {
        state.draftTone = pickBtn.dataset.sbPick;
        document.querySelectorAll('[data-sb-pick]').forEach(b => {
          b.classList.toggle('is-selected', b.dataset.sbPick === state.draftTone);
        });
        return;
      }

      const chipBtn = e.target.closest('[data-sb-chip]');
      if (chipBtn) {
        const inp = document.getElementById('sb-note-input');
        if (inp) inp.value = chipBtn.dataset.sbChip;
        const ct = chipBtn.dataset.sbChipTone;
        if (ct) {
          state.draftTone = ct;
          document.querySelectorAll('[data-sb-pick]').forEach(b => {
            b.classList.toggle('is-selected', b.dataset.sbPick === state.draftTone);
          });
        }
        return;
      }

      if (e.target.closest('[data-sb-modal-save]')) {
        saveModalEdit(e.target.closest('[data-sb-modal-save]'));
        return;
      }

      if (e.target.closest('[data-sb-modal-close]') || e.target.id === 'sb-edit-modal') {
        closeModal();
        return;
      }
    });

    document.addEventListener('input', (e) => {
      if (e.target && e.target.matches && e.target.matches('[data-sb-search]')) {
        state.query = e.target.value.trim();
        rerenderBoard();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && document.getElementById('sb-edit-modal')) {
        closeModal();
      }
    });
  }

  window.statusBoardHTML = function statusBoardHTML() {
    if (!state.loadedFromServer) {
      setTimeout(fetchServerOverrides, 0);
    }
    return `
      <section class="sb-wrap" aria-label="แดชบอร์ดติดตามสถานะหน่วยบริการ GECC รายกลุ่ม">
        <h2 class="section-t" style="margin-top:0">สถานะการดำเนินการหน่วยบริการ GECC รายกลุ่ม (ครบทั้ง 10 กลุ่ม)</h2>
        <div id="gecc-status-board">${renderInnerHTML()}</div>
      </section>
    `;
  };

  window.GECCStatusBoard = {
    refresh: () => {
      state.loadedFromServer = false;
      return fetchServerOverrides();
    },
    rerender: rerenderBoard
  };
})();
