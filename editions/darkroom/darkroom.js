'use strict';

const rolls = [
  {
    title: '拾页',
    category: '知识库检索',
    story: '十万条知识库文档里，带权限过滤的查询拖慢了搜索。我把权限判断放进查询，再为常用筛选补上组合索引。',
    metric: ['P95 查询响应', '1,800', '240', 'ms', '降至'],
    tech: 'PostgreSQL / TypeScript',
    frames: [
      [3, '检索终端', '置于工作台上的老式检索终端', '50% 53%'],
      [1, '档案索引', '收在档案盒中的分隔卡片', '50% 48%'],
      [2, '输入键阵', '机械键盘的键帽与排列', '50% 51%']
    ]
  },
  {
    title: '码头',
    category: '团队发布台',
    story: '发布原本要在构建日志、镜像和环境记录之间反复核对。我把它们串入同一条发布记录，让值班同事能从一次构建追到上线版本。',
    metric: ['平均发布时间', '18', '4', 'min', '降至'],
    tech: 'Go / Docker / GitHub Actions',
    frames: [
      [4, '控制旋钮', '金属控制旋钮的近景', '50% 48%'],
      [5, '切换模块', '工作台上的透明机械开关', '50% 50%'],
      [6, '分拣格栅', '金属分拣架与档案夹', '50% 55%']
    ]
  },
  {
    title: '折线',
    category: '离线巡检',
    story: '地下机房的信号时有时无。我让巡检表单先把读数写入本地草稿，重新打开可以接着填，恢复联网后再把记录同步给团队。',
    metric: ['意外退出后草稿恢复率', '72', '99', '%', '提升至'],
    tech: 'React / IndexedDB',
    frames: [
      [7, '巡检工具箱', '展开的金属工具箱与内部收纳格', '50% 50%'],
      [8, '数据接头', '盘绕的接线与端子', '50% 53%'],
      [9, '巡检标记', '叠放的圆形金属标记', '50% 57%']
    ]
  }
];

const byId = (id) => document.getElementById(id);
const stage = byId('stage');
const develop = byId('develop');
const filmstrip = byId('filmstrip');
const positive = stage.querySelector('.positive');
const negative = stage.querySelector('.negative');
const presets = document.querySelectorAll('[data-cut]');
const thumbnails = [];
const imageSource = (photo) => '../../reworks/media/study-' + photo + '.webp';
const rollNumber = (rollIndex) => String(rollIndex + 1).padStart(2, '0');
const frameId = (rollIndex, frameIndex) => rollNumber(rollIndex) + '—' + 'ABC'[frameIndex];

function displayFrame(rollIndex, frameIndex) {
  const roll = rolls[rollIndex];
  const [photo, name, description, position] = roll.frames[frameIndex];
  const [metric, from, to, unit, direction] = roll.metric;
  positive.src = negative.src = imageSource(photo);
  positive.alt = description;
  stage.style.setProperty('--focus', position);
  const text = {
    'frame-id': frameId(rollIndex, frameIndex),
    'view-title': roll.title + ' / ' + name,
    'roll-code': 'ROLL / ' + rollNumber(rollIndex),
    category: roll.category,
    'project-title': roll.title,
    story: roll.story,
    'metric-name': metric,
    before: from,
    after: to,
    unit,
    tech: roll.tech
  };
  for (const [id, value] of Object.entries(text)) byId(id).textContent = value;
  document.querySelector('.change').setAttribute('aria-label', direction);
  for (const button of thumbnails) {
    const current = Number(button.dataset.roll) === rollIndex && Number(button.dataset.frame) === frameIndex;
    button.setAttribute('aria-pressed', String(current));
  }
}

function buildFilmstrip() {
  for (const [rollIndex, roll] of rolls.entries()) {
    const group = document.createElement('section');
    group.className = 'roll';
    const title = document.createElement('h3');
    title.className = 'roll-title';
    const number = document.createElement('small');
    number.textContent = 'ROLL / ' + rollNumber(rollIndex);
    title.append(number, roll.title);
    const frames = document.createElement('div');
    frames.className = 'frames';
    for (const [frameIndex, [photo, name]] of roll.frames.entries()) {
      const button = document.createElement('button');
      const code = frameId(rollIndex, frameIndex);
      button.type = 'button';
      button.className = 'frame';
      button.dataset.roll = String(rollIndex);
      button.dataset.frame = String(frameIndex);
      button.setAttribute('aria-label', roll.title + '，' + name + '，画格 ' + code);
      button.setAttribute('aria-controls', 'stage project-title');
      const thumbnail = document.createElement('img');
      thumbnail.src = imageSource(photo);
      thumbnail.alt = '';
      const caption = document.createElement('span');
      caption.className = 'picture-no';
      caption.textContent = code;
      button.append(thumbnail, caption);
      button.addEventListener('click', (event) => {
        displayFrame(rollIndex, frameIndex);
        if (event.detail > 0 && window.matchMedia('(max-width: 690px)').matches) {
          document.querySelector('.viewer').scrollIntoView({block: 'start', behavior: 'instant'});
        }
      });
      frames.append(button);
      thumbnails.push(button);
    }
    group.append(title, frames);
    filmstrip.append(group);
  }
}

function applyCut(value) {
  develop.value = String(value);
  const percent = Number(develop.value);
  stage.style.setProperty('--cut', percent + '%');
  develop.setAttribute('aria-valuetext', '正片 ' + percent + '%，底片 ' + (100 - percent) + '%');
  const active = percent === 0 || percent === 100 ? percent : 74;
  for (const preset of presets) preset.setAttribute('aria-pressed', String(Number(preset.dataset.cut) === active));
}

buildFilmstrip();
displayFrame(0, 0);
develop.addEventListener('input', () => applyCut(develop.value));
for (const preset of presets) preset.addEventListener('click', () => applyCut(preset.dataset.cut));
filmstrip.addEventListener('keydown', (event) => {
  const index = thumbnails.indexOf(event.target);
  if (index < 0) return;
  const last = thumbnails.length - 1;
  const next = { ArrowLeft: Math.max(index - 1, 0), ArrowRight: Math.min(index + 1, last), Home: 0, End: last }[event.key];
  if (next === undefined) return;
  event.preventDefault();
  thumbnails[next].focus();
  thumbnails[next].click();
});
