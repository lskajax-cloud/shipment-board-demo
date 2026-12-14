#!/usr/bin/env python3
"""
공개 데모용 가상 데이터 생성기
--------------------------------
이 스크립트가 만드는 모든 값(거래처·담당자·수주번호·비고·날짜)은 **완전한 가상 데이터**입니다.
실제 회사·거래처·수주 정보와는 아무 관련이 없습니다.

  python3 tools/gen_sample_data.py

생성물: data/snapshot.json, data/snapshot.js
기준일(ANCHOR)은 data 안에 그대로 저장되고, 화면(demo-mode.js)이 오늘 날짜에 맞춰
전체 날짜를 같은 일수만큼 옮겨서 보여 줍니다. 그래서 언제 열어도 지연/임박/완료가 살아 있습니다.
"""
import json
import random
import uuid
from datetime import date, timedelta

ANCHOR = date(2026, 12, 14)          # 데모 기준일
RNG = random.Random(20261214)        # 재현 가능한 난수

# ---------------------------------------------------------------- 가상 거래처·담당자
CUSTOMERS = {
    '본사': ['(주)한국플라스틱', '(주)미래테크', '(주)태성산업', '한빛산업'],
    '경인': ['에이원정밀', '삼우시스템', '대성정밀', '(주)정우금속'],
    '광주': ['성우정밀', '광명테크'],
    '부산': ['동방산업', '원일정밀'],
    '대구': ['(주)서진테크', '우성전자'],
    '해외': ['ABC Molding (베트남)', 'Northline Plastics (멕시코)',
             'Sunrise Components (미국)', 'PT Global Plast (인도네시아)'],
}
SALES = {
    '본사': ['홍길동', '김철수'],
    '경인': ['이영희', '박민수'],
    '광주': ['정대현'],
    '부산': ['최유진'],
    '대구': ['강태호'],
    '해외': ['서지훈'],
}
OVERSEA = {
    'ABC Molding (베트남)': '베트남',
    'Northline Plastics (멕시코)': '멕시코',
    'Sunrise Components (미국)': '미국',
    'PT Global Plast (인도네시아)': '인도네시아',
}
DEPTS = ['생산 1팀', '생산 2팀']

TR_MODELS = [
    ('FRANCIA-510s-E II', 'EII TYPE'),
    ('FRANCIA-508s-E II', 'EII TYPE'),
    ('FRANCIA-510-E II', 'EII TYPE'),
    ('FRANCIA-1013-E II', 'EII TYPE'),
    ('FRANCIA-1015-E II', 'EII TYPE'),
    ('FRANCIA-308is-E', 'E TYPE'),
    ('FRANCIA-3520', 'FRANCIA'),
    ('FRANCIA-2518', 'FRANCIA'),
    ('FRANCIA-750-E II', 'EII TYPE'),
    ('FRANCIA-1200-E II', 'EII TYPE'),
]
SMUS_MODELS = [('SMUS-600', '600-V'), ('SMUS-800', '800-V'), ('SMUS-400', '400-V')]

OPTIONS = [
    'EUROMAP67, 1축 회전공압',
    '상하 500MM 연장, 대기위치 200MM 연장',
    '주행 LED DISPLAY 적용, 2POINT GRIP 적용',
    'SPECIAL COLOR(BLUE), 수량카운터 추가',
    'EUROMAP12, 기종명 스티커 색상 변경',
]
NOTES = [
    '납기 1주 연기 요청 접수',
    '재고 사용으로 출고',
    '고객사 라인 증설에 따른 긴급 건',
    '이전 건 통합 발주',
    '수출 포장 사양 별도 협의',
    '시운전 일정 고객사와 조율 중',
    '부분 선출고 후 잔량 출고',
]
DECIDES = ['김부장', '이과장', '박대리']


def clamp_past(received: date, order: date):
    """접수·수주일은 기준일 이전으로 맞춘다(미래 접수일 방지)."""
    if received > ANCHOR:
        received = ANCHOR - timedelta(days=RNG.randint(1, 6))
    if order < received:
        order = received
    if order > ANCHOR:
        order = ANCHOR - timedelta(days=RNG.randint(0, 2))
        if order < received:
            order = received
    return received, order


def ymd(d: date) -> str:
    return d.isoformat()


def fake_id() -> str:
    # uuid4 모양이지만 내용은 가상
    return str(uuid.UUID(int=RNG.getrandbits(128), version=4))


def office_cust(office):
    cust = RNG.choice(CUSTOMERS[office])
    sales = RNG.choice(SALES[office])
    return cust, sales


def base_tr(seq, office, due, status, shipped=''):
    model, grp = RNG.choice(TR_MODELS)
    cust, sales = office_cust(office)
    # 접수 → 수주 확정 → 납기
    lead = RNG.randint(10, 45)
    received = due - timedelta(days=lead + RNG.randint(0, 12))
    order = received + timedelta(days=RNG.randint(2, 9))
    received, order = clamp_past(received, order)
    first_due = due - timedelta(days=RNG.choice([0, 0, 0, 7, 14, 21]))
    base = due - timedelta(days=RNG.randint(7, 16))
    item = {
        't': 'TR',
        'id': fake_id(),
        'no': 'SO2026-%03d' % seq,
        'pr': 'RQ-2026-%03d' % seq,
        'cust': cust,
        'model': model,
        'grp': grp,
        'qty': RNG.choice([1, 1, 1, 1, 2, 2, 3]),
        'office': office,
        'sales': sales,
        'order': ymd(order),
        'received': ymd(received),
        'due': ymd(due) if due else '',
        'firstDue': ymd(first_due) if due else '',
        'shipped': shipped,
        'status': status,
        'base': ymd(base) if due else '',
        'dept': RNG.choice(DEPTS),
        'erp': True,
        'kind': '수주',
    }
    if cust in OVERSEA:
        item['oversea'] = OVERSEA[cust]
    if RNG.random() < 0.28:
        item['option'] = True
        item['optionDetail'] = RNG.choice(OPTIONS)
    if RNG.random() < 0.30:
        item['note'] = RNG.choice(NOTES)
    if RNG.random() < 0.15:
        item['decide'] = RNG.choice(DECIDES)
    return item


def base_smus(seq, office, due, status, shipped=''):
    model, grp = RNG.choice(SMUS_MODELS)
    cust, sales = office_cust(office)
    lead = RNG.randint(3, 20)
    received = due - timedelta(days=lead) if due else ANCHOR - timedelta(days=10)
    order = received + timedelta(days=RNG.randint(0, 3))
    received, order = clamp_past(received, order)
    item = {
        't': 'SMUS',
        'id': fake_id(),
        'no': 'SM2026-%03d' % seq,
        'pr': 'RQ-2026-S%03d' % seq,
        'cust': cust,
        'model': model,
        'grp': grp,
        'qty': RNG.choice([1, 1, 1, 2]),
        'office': office,
        'sales': sales,
        'order': ymd(order),
        'received': ymd(received),
        'due': ymd(due) if due else '',
        'firstDue': ymd(due) if due else '',
        'shipped': shipped,
        'status': status,
        'erp': True,
    }
    if cust in OVERSEA:
        item['oversea'] = OVERSEA[cust]
    if RNG.random() < 0.25:
        item['note'] = RNG.choice(NOTES[:3])
    if status == '출고완료':
        item['stock'] = RNG.random() < 0.5
        item['packDone'] = True
    return item


def build_tr():
    rows = []
    seq = 0

    # --- 출고완료 13건 (7~12월 실적 분포)
    done_specs = [
        (date(2026, 7, 8), date(2026, 7, 3)),
        (date(2026, 8, 12), date(2026, 8, 10)),
        (date(2026, 8, 26), date(2026, 8, 21)),
        (date(2026, 9, 9), date(2026, 9, 4)),
        (date(2026, 9, 23), date(2026, 9, 18)),
        (date(2026, 10, 14), date(2026, 10, 8)),
        (date(2026, 10, 27), date(2026, 10, 20)),
        (date(2026, 11, 6), date(2026, 11, 4)),
        (date(2026, 11, 17), date(2026, 11, 13)),
        (date(2026, 11, 27), date(2026, 11, 25)),
        (date(2026, 12, 3), date(2026, 12, 2)),
        (date(2026, 12, 9), date(2026, 12, 9)),
        (date(2026, 12, 11), date(2026, 12, 11)),
    ]
    for due, shipped in done_specs:
        seq += 1
        rows.append(base_tr(seq, RNG.choice(list(CUSTOMERS)), due, '출고완료', ymd(shipped)))

    # --- 수주취소 1건
    seq += 1
    rows.append(base_tr(seq, '경인', date(2026, 11, 28), '수주취소'))

    # --- 진행중 21건
    open_specs = [
        # (출고요청일, 상태)
        (date(2026, 11, 20), '생산 중'),       # 지연
        (date(2026, 12, 2), '생산 중'),        # 지연
        (date(2026, 12, 5), '생산완료'),       # 지연
        (date(2026, 12, 8), '수출포장완료'),   # 지연
        (date(2026, 12, 11), '생산완료'),       # 지연
        (date(2026, 12, 15), '생산 중'),       # 임박
        (date(2026, 12, 16), '생산완료'),      # 임박
        (date(2026, 12, 17), '시운전'),        # 임박
        (date(2026, 12, 18), '생산 중'),       # 임박
        (date(2026, 12, 19), '수출포장완료'),   # 임박
        (date(2026, 12, 21), '생산 중'),       # 임박
        (date(2026, 12, 23), '시작 전'),       # 이번 달
        (date(2026, 12, 24), '생산 중'),       # 이번 달
        (date(2026, 12, 28), '신규'),          # 이번 달
        (date(2026, 12, 30), '시작 전'),       # 이번 달
        (date(2027, 1, 5), '신규'),            # 다음 달
        (date(2027, 1, 12), '시작 전'),        # 다음 달
        (date(2027, 1, 20), '신규'),           # 다음 달
        (date(2027, 1, 28), '시작 전'),        # 다음 달
    ]
    offices = ['본사', '경인', '광주', '부산', '대구', '해외']
    for i, (due, status) in enumerate(open_specs):
        seq += 1
        rows.append(base_tr(seq, offices[i % len(offices)], due, status))

    # 일정 미정 1건
    seq += 1
    it = base_tr(seq, '본사', date(2026, 12, 20), '미확정수주')
    it['due'] = ''
    it['firstDue'] = ''
    it['base'] = ''
    it['note'] = '고객사 사양 확정 대기 · 출고일 미정'
    rows.append(it)

    # 홀딩 1건 (진행중 집계에서 빠짐)
    seq += 1
    it = base_tr(seq, '대구', date(2026, 12, 22), '홀딩')
    it['stop'] = True
    it['note'] = '고객사 자금 일정으로 보류 요청'
    rows.append(it)

    return rows


def build_smus():
    rows = []
    seq = 0

    # 출고완료 6건
    done_specs = [
        (date(2026, 7, 21), date(2026, 7, 21)),
        (date(2026, 9, 15), date(2026, 9, 14)),
        (date(2026, 10, 20), date(2026, 10, 20)),
        (date(2026, 11, 10), date(2026, 11, 7)),
        (date(2026, 12, 2), date(2026, 12, 2)),
        (date(2026, 12, 10), date(2026, 12, 10)),
    ]
    for due, shipped in done_specs:
        seq += 1
        rows.append(base_smus(seq, RNG.choice(list(CUSTOMERS)), due, '출고완료', ymd(shipped)))

    # 진행중 9건
    open_specs = [
        (date(2026, 12, 1), '생산완료', '부산'),   # 지연
        (date(2026, 12, 9), '생산 중', '경인'),    # 지연
        (date(2026, 12, 15), '생산완료', '본사'),  # 임박
        (date(2026, 12, 16), '생산 중', '본사'),   # 임박
        (date(2026, 12, 18), '시작 전', '광주'),   # 임박
        (date(2026, 12, 22), '시작 전', '경인'),   # 이번 달
        (date(2026, 12, 24), '신규', '대구'),      # 이번 달
        (date(2026, 12, 30), '시작 전', '본사'),   # 이번 달
        (date(2027, 1, 8), '신규', '해외'),        # 다음 달
    ]
    for due, status, office in open_specs:
        seq += 1
        rows.append(base_smus(seq, office, due, status))

    return rows


def main():
    tr = build_tr()
    smus = build_smus()
    snap = {
        'schema': 1,
        'demo': True,
        'anchor': ymd(ANCHOR),
        'generatedAt': '%s 10:00' % ymd(ANCHOR),
        'generatedIso': '%sT10:00:00+09:00' % ymd(ANCHOR),
        'source': '공개 데모용 가상 샘플 데이터',
        'windowStart': ymd(ANCHOR - timedelta(days=200)),
        'tr': tr,
        'smus': smus,
    }
    with open('data/snapshot.json', 'w', encoding='utf-8') as f:
        json.dump(snap, f, ensure_ascii=False, indent=1)
    with open('data/snapshot.js', 'w', encoding='utf-8') as f:
        f.write('/* 공개 데모용 가상 샘플 데이터 — tools/gen_sample_data.py 로 생성 (실제 정보 없음) */\n')
        f.write('window.SHIPMENT_SNAPSHOT = ')
        f.write(json.dumps(snap, ensure_ascii=False, separators=(',', ':')))
        f.write(';\n')
    print('TR %d건 · SMUS %d건' % (len(tr), len(smus)))


if __name__ == '__main__':
    main()
