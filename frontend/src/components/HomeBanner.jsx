import "../componentCSS/banner.css";

export default function HomeBanner() {
  return (
    <div className="banner">
      <div className="banner-content">
        <h1 className="banner-title">
          <img alt=" " class="title-logo" src="https://occ-0-6058-3662.1.nflxso.net/dnm/api/v6/eqGYB0rWyxMG8aWlkQtIAq5OXYY/AAAABTjXNwPurJEceT6JTZCcoxTxd6QsdFx5Lo3K9-g97PNo2U30Rn-TZ4NacvHOoV3cAtYcFII2zfq_h2d-GV6dj6lS0xXntYdoieD5kmtUu3xEZ1o5-ACOzf0W7XME7RPHQNpDJs_0roftYUcHDJJrmP8xf78ievQEz4ZQaO6OmdTf9M6PBWeexg.webp?r=295" title=" "></img>
        </h1>

        <p className="banner-description">
          A superstar actress. A heartthrob actor.
          A guarded interpreter. Things get complicated
          behind the scenes of a dating show overseas.
        </p>

        <div className="banner-buttons">
          <button className="play-btn">▶ Play</button>
          <button className="info-btn">ℹ More Info</button>
        </div>
      </div>

      <div className="fade-bottom"></div>
    </div>
  );
}
