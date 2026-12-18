const STATUS = Object.freeze({
  released: "released",
  testing: "testing",
  developing: "developing",
});

const appCatalog = [
  {
    title: "ヤドログ",
    summary: "オカヤドカリとの毎日を記録。観察履歴・潜り日数・思い出の写真を一匹ずつ管理。",
    status: STATUS.released,
    image: "./apps/yadolog/assets/card.webp",
    href: "https://apps.apple.com/us/app/%E3%83%A4%E3%83%89%E3%83%AD%E3%82%B0/id6816950502",
    detailHref: "./apps/yadolog/",
  },
  {
    title: "ねことも！ポモドーロ",
    summary: "猫たちと一緒に集中時間を楽しむポモドーロタイマー",
    status: STATUS.released,
    image: "./apps/nekotomo/assets/nekotomo-hero-1920x1080.PNG",
    href:
      "https://apps.apple.com/jp/app/%E3%81%AD%E3%81%93%E3%81%A8%E3%82%82-%E3%83%9D%E3%83%A2%E3%83%89%E3%83%BC%E3%83%AD/id6777685263",
    detailHref: "./apps/nekotomo/",
  },
  {
    title: "いらすとやからの脱出",
    summary: "いらすとやの世界を探索する脱出ゲーム",
    status: STATUS.released,
    image: "./images/irasutoya-card.png",
    href: "https://apps.apple.com/jp/app/id6747669718",
    detailHref: "./apps/irasutoya-escape/",
  },
  {
    title: "ふりむきミリオンキャット",
    summary: "振り向く猫を集めるカジュアルゲーム",
    status: STATUS.testing,
    image: "./images/millioncat-card.png",
    href: "./apps/hurimuki/",
  },
  {
    title: "ウチ猫冒険記",
    summary: "3匹の猫を切り替えて進む2Dアクション。猫たちの小さな冒険の物語。",
    status: STATUS.developing,
    image: "./images/uchineko-card.png",
    href: "",
  },
];

const statusMap = {
  [STATUS.released]: {
    label: "配信中",
    className: "status-badge--released",
  },
  [STATUS.testing]: {
    label: "テスター募集中",
    className: "status-badge--testing",
  },
  [STATUS.developing]: {
    label: "開発中",
    className: "status-badge--developing",
  },
};

const appsRoot = document.querySelector("#apps");
const template = document.querySelector("#app-card-template");

function getButtonLabel(app) {
  if (app.status === STATUS.testing) {
    return "詳細を見る";
  }

  if (app.status === STATUS.developing) {
    return "Coming Soon";
  }

  if (getUrlHost(app.href) === "apps.apple.com") {
    return "App Store";
  }

  if (getUrlHost(app.href) === "play.google.com") {
    return "Google Play";
  }

  return "詳細を見る";
}

function getParsedUrl(href) {
  if (!href) {
    return null;
  }

  try {
    return new URL(href, window.location.href);
  } catch (error) {
    console.warn("Invalid app href:", href, error);
    return null;
  }
}

function getUrlHost(href) {
  return getParsedUrl(href)?.host ?? "";
}

function isExternalUrl(href) {
  const url = getParsedUrl(href);
  return Boolean(url && url.origin !== window.location.origin);
}

function createAction(app) {
  const label = getButtonLabel(app);

  if (!app.href) {
    const button = document.createElement("span");
    button.className = "button button--disabled";
    button.textContent = label;
    return button;
  }

  const link = document.createElement("a");
  link.className = "button";
  link.href = app.href;
  link.textContent = label;

  if (isExternalUrl(app.href)) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }

  return link;
}

appCatalog.forEach((app) => {
  const fragment = template.content.cloneNode(true);
  const badge = fragment.querySelector(".status-badge");
  const image = fragment.querySelector("img");
  const title = fragment.querySelector(".app-card__title");
  const summary = fragment.querySelector(".app-card__summary");
  const actions = fragment.querySelector(".app-card__actions");
  const status = statusMap[app.status];

  badge.textContent = status.label;
  badge.classList.add(status.className);
  image.src = app.image;
  image.alt = `${app.title}の代表画像`;
  title.textContent = app.title;
  summary.textContent = app.summary;
  if (app.detailHref) {
    const detail = document.createElement("a");
    detail.className = "button button--secondary";
    detail.href = app.detailHref;
    detail.textContent = "詳細を見る";
    actions.append(detail);
  }
  actions.append(createAction(app));

  appsRoot.append(fragment);
});

