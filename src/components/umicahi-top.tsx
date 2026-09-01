function IrodoriLogo() {
  return (
    <a href="/" className="irodori-logo" aria-label="訪問看護ステーション いろどり">
      <span className="irodori-logo-kana" aria-hidden="true">
        <span className="kana-green">い</span>
        <span className="kana-amber">ろ</span>
        <span className="kana-blue">ど</span>
        <span className="kana-pink">り</span>
      </span>
      <span className="irodori-logo-sub">訪問看護ステーション</span>
    </a>
  );
}

export function LoadOverlay() {
  return (
    <div className="load">
      <IrodoriLogo />
    </div>
  );
}

export function Header() {
  return (
    <header>
      <div className="btn_nav en">
        <p className="menu">
          <span></span>
        </p>
        <p className="title f_pp">MENU</p>
      </div>

      <div className="header_normal">
        <h1 className="logo">
          <IrodoriLogo />
        </h1>

        <div className="header_inner">
          <h1 className="logo">
            <IrodoriLogo />
          </h1>
          <nav className="navigation">
            <ul className="navigation_list">
              <li className="list_item01">
                <a href="/#message">
                  <span className="jp">私たちについて</span>
                  <span className="en">About</span>
                </a>
              </li>
              <li className="list_item02">
                <a href="/#service">
                  <span className="jp">サービス</span>
                  <span className="en">Service</span>
                </a>
              </li>
              <li className="list_item03">
                <a href="/#staff">
                  <span className="jp">採用情報</span>
                  <span className="en">Recruit</span>
                </a>
              </li>
              <li className="list_item04">
                <a href="/#footer">
                  <span className="jp">会社概要</span>
                  <span className="en">Company</span>
                </a>
              </li>
              <li className="list_item05">
                <a href="/#journal">
                  <span className="jp">お知らせ</span>
                  <span className="en">News</span>
                </a>
              </li>
            </ul>
          </nav>

          <p className="btn_contact">
            <a href="#" className="irodori-header-line">
              公式LINE
            </a>
          </p>

          <div className="header_bnr">
            <p className="header_bnr_item bnr_attend">
              <a href="#" target="_blank" data-label="公式LINEで相談" rel="noreferrer">
                <img src="/assets/img/common/head_bnr_attend_sp.jpg" alt="いろどり公式LINE ご相談はこちら" />
              </a>
            </p>
            <p className="header_bnr_item bnr_recruit">
              <a href="#" target="_blank" data-label="いろどり採用" rel="noreferrer">
                <img src="/assets/img/common/head_bnr_recruit2_sp.jpg" alt="いろどり採用 スタッフ募集についてはこちら" />
              </a>
            </p>
          </div>

          <div className="header_contact cmn_contact">
            <div className="cmn_contact_item cmn_contact_tel">
              <p className="icon">
                <span></span>
              </p>
              <div className="box_text">
                <h3 className="title">お電話でのご相談</h3>
                <p className="num f_pp">
                  <a href="tel:0940515515">0940-51-5515</a>
                </p>
                <p className="note">[受付]　9:00 - 18:00</p>
              </div>
            </div>

            <div className="cmn_contact_item cmn_contact_mail">
              <p className="icon">
                <span></span>
              </p>
              <div className="box_text">
                <h3 className="title">公式LINEでのご相談</h3>
                <p className="btn_border">
                  <a href="#">
                    <span className="arrow"></span>
                    <span className="irodori-btn-text">公式LINEへ</span>
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="header_fixed">
        <h1 className="logo">
          <IrodoriLogo />
        </h1>

        <div className="header_inner">
          <nav className="navigation">
            <ul className="navigation_list">
              <li className="list_item01">
                <a href="/#message">
                  <span className="jp">私たちについて</span>
                </a>
              </li>
              <li className="list_item02">
                <a href="/#service">
                  <span className="jp">サービス</span>
                </a>
              </li>
              <li className="list_item03">
                <a href="/#staff">
                  <span className="jp">採用情報</span>
                </a>
              </li>
              <li className="list_item04">
                <a href="/#footer">
                  <span className="jp">会社概要</span>
                </a>
              </li>
              <li className="list_item05">
                <a href="/#journal">
                  <span className="jp">お知らせ</span>
                </a>
              </li>
            </ul>
          </nav>

          <p className="btn_contact">
            <a href="#" className="irodori-header-line">
              公式LINE
            </a>
          </p>
        </div>
      </div>

      <p className="layer"></p>
    </header>
  );
}

export function MainVisual() {
  return (
    <div className="mainvisual fade fade_block fade_first">
      <div className="mainvisual_inner">
        <div className="slide_wrap">
          <div className="slide">
            <div className="slide_item">
              <picture>
                <source media="(min-width:801px)" srcSet="/assets/img/top/main_img01.jpg 1x, assets/img/top/main_img01@2x.jpg 2x" />
                <source media="(max-width:800px)" srcSet="/assets/img/top/main_img01_sp.jpg" />
                <img src="/assets/img/top/main_img01.jpg" alt="訪問看護ステーションいろどりのイメージ" />
              </picture>
            </div>

            <div className="slide_item">
              <picture>
                <source media="(min-width:801px)" srcSet="/assets/img/top/main_img02.jpg 1x, assets/img/top/main_img02@2x.jpg 2x" />
                <source media="(max-width:800px)" srcSet="/assets/img/top/main_img02_sp.jpg" />
                <img src="/assets/img/top/main_img02.jpg" alt="訪問看護ステーションいろどりのイメージ" />
              </picture>
            </div>

            <div className="slide_item">
              <picture>
                <source media="(min-width:801px)" srcSet="/assets/img/top/main_img03.jpg 1x, assets/img/top/main_img03@2x.jpg 2x" />
                <source media="(max-width:800px)" srcSet="/assets/img/top/main_img03_sp.jpg" />
                <img src="/assets/img/top/main_img03.jpg" alt="訪問看護ステーションいろどりのイメージ" />
              </picture>
            </div>
          </div>
        </div>
      </div>
      <p className="mainvisual_copy">
        あなたの人生に、
        <span>彩り</span>
        を。
      </p>
    </div>
  );
}

export function News() {
  return (
    <section className="section news fade fade_block fade_first">
      <h2 className="news_title">
        <span>お知らせ</span>
      </h2>
      <div className="news_inner">
        <ul className="news_list">
          <li>
            <a href="#">
              <p>
                <span className="hlight">スタッフ募集中！ご相談・ご応募は公式LINEからお気軽にどうぞ。</span>
              </p>
            </a>
          </li>
        </ul>
      </div>
      <p className="arrow l_center">
        <svg viewBox="0 0 46 26">
          <use xlinkHref="/assets/img/common/ico_arrow.svg#ico_arrow" />
        </svg>
      </p>
    </section>
  );
}

export function Message() {
  return (
    <section className="section message fade fade_group" id="message">
      <div className="message_inner">
        <div className="box_text">
          <h2 className="title">情熱と愛のある訪問看護</h2>
          <div className="box_text_inner">
            <p className="txt">
              あなたの人生に<span className="c_pink">彩り</span>を。
              <br />
              <span className="c_blue">らしく生きる</span>を支える
            </p>
            <p className="txt">
              病気や障がいがあっても、住み慣れたおうちで、その人らしく過ごせるように。わたしたちは、利用者さん一人ひとりの「こうありたい」に寄り添い、暮らしに小さな彩りを添えていく訪問看護を大切にしています。
            </p>
            <p className="txt">精神疾患・発達障がい・脳血管障がい・神経難病など、幅広い年齢層・症状の方へ。情熱と愛をもって、ご本人とご家族の毎日を支えます。</p>
            <p className="btn_border">
              <a href="#">
                <span className="arrow"></span>
                <span className="irodori-btn-text">いろどりについて</span>
              </a>
            </p>
          </div>
        </div>
        <div className="box_img">
          <p className="img img01">
            <img src="/assets/img/top/message_img01.jpg" alt="訪問看護ステーションいろどりの理念イメージ" />
          </p>
          <p className="img img02">
            <img src="/assets/img/top/message_img02.jpg" alt="訪問看護ステーションいろどりの理念イメージ" />
          </p>
        </div>
      </div>
    </section>
  );
}

export function Service() {
  return (
    <section className="section service fade fade_group" id="service">
      <p className="img">
        <picture>
          <source media="(min-width:801px)" srcSet="/assets/img/top/service_img01_2.jpg" />
          <source media="(max-width:800px)" srcSet="/assets/img/top/service_img01_2_sp.jpg" />
          <img src="/assets/img/top/service_img01_2.jpg" alt="訪問看護とリハビリのイメージ" />
        </picture>
      </p>
      <div className="box_text">
        <div className="box_text_inner">
          <h2 className="title">おうちで受けられる、看護とリハビリ。</h2>
          <p className="txt">
            看護師・理学療法士(PT)・作業療法士(OT)が連携し、医療的ケアから日常動作のリハビリ、こころのケアまで、ご自宅で総合的に支えます。精神疾患・発達障がい・脳血管障がい・神経難病など、幅広い年齢・症状に対応します。
          </p>
          <p className="btn_border">
            <a href="#">
              <span className="arrow"></span>
              <span className="irodori-btn-text">サービスの詳細へ</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

export function Episode() {
  return (
    <section className="section episode fade fade_group">
      <div className="episode_title wrap_1240">
        <h2 className="title">IRODORI VOICE ／ 利用者さんの声</h2>
        <p className="txt">
          「○○したい」「家に帰りたい」——そんな願いに寄り添う中で出会った、暮らしの中の小さな彩りのエピソードをご紹介します。
        </p>
      </div>

      <div className="episode_list">
        <div className="episode_list_inner">
          <p className="episode_list_item">
            <a href="/episode/#episode01">
              <picture>
                <source media="(min-width:801px)" srcSet="/assets/img/top/episode_img01.jpg" />
                <source media="(max-width:800px)" srcSet="/assets/img/top/episode_img01_sp.jpg" />
                <img src="/assets/img/top/episode_img01.jpg" alt="利用者さんとの時間" />
              </picture>
            </a>
          </p>
          <p className="episode_list_item">
            <a href="/episode/#episode02">
              <picture>
                <source media="(min-width:801px)" srcSet="/assets/img/top/episode_img02.jpg" />
                <source media="(max-width:800px)" srcSet="/assets/img/top/episode_img02_sp.jpg" />
                <img src="/assets/img/top/episode_img02.jpg" alt="利用者さんとの時間" />
              </picture>
            </a>
          </p>
          <p className="episode_list_item">
            <a href="/episode/#episode03">
              <picture>
                <source media="(min-width:801px)" srcSet="/assets/img/top/episode_img03.jpg" />
                <source media="(max-width:800px)" srcSet="/assets/img/top/episode_img03_sp.jpg" />
                <img src="/assets/img/top/episode_img03.jpg" alt="利用者さんとの時間" />
              </picture>
            </a>
          </p>
          <p className="episode_list_item">
            <a href="/episode/#episode01">
              <picture>
                <source media="(min-width:801px)" srcSet="/assets/img/top/episode_img01.jpg" />
                <source media="(max-width:800px)" srcSet="/assets/img/top/episode_img01_sp.jpg" />
                <img src="/assets/img/top/episode_img01.jpg" alt="利用者さんとの時間" />
              </picture>
            </a>
          </p>
          <p className="episode_list_item">
            <a href="/episode/#episode02">
              <picture>
                <source media="(min-width:801px)" srcSet="/assets/img/top/episode_img02.jpg" />
                <source media="(max-width:800px)" srcSet="/assets/img/top/episode_img02_sp.jpg" />
                <img src="/assets/img/top/episode_img02.jpg" alt="利用者さんとの時間" />
              </picture>
            </a>
          </p>
          <p className="episode_list_item">
            <a href="/episode/#episode03">
              <picture>
                <source media="(min-width:801px)" srcSet="/assets/img/top/episode_img03.jpg" />
                <source media="(max-width:800px)" srcSet="/assets/img/top/episode_img03_sp.jpg" />
                <img src="/assets/img/top/episode_img03.jpg" alt="利用者さんとの時間" />
              </picture>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

export function Staff() {
  return (
    <section className="section staff" id="staff">
      <div className="staff_inner fade fade_group">
        <p className="img">
          <picture>
            <source media="(min-width:801px)" srcSet="/assets/img/top/staff_img01_2.jpg" />
            <source media="(max-width:800px)" srcSet="/assets/img/top/staff_img01_2_sp.jpg" />
            <img src="/assets/img/top/staff_img01.jpg" alt="いろどりのスタッフイメージ" />
          </picture>
        </p>
        <div className="staff_title">
          <h2 className="title">いろどりのスタッフ</h2>
          <p className="en f_pp">IRODORI STAFF</p>
        </div>
        <div className="box_text">
          <p className="txt">
            いろどりの財産は、その人“らしさ”を支える専門職のチーム。看護・リハビリ・こころのケアの仲間をご紹介します。
          </p>
          <p className="btn_border">
            <a href="#">
              <span className="arrow"></span>
              <span className="irodori-btn-text">スタッフ紹介へ</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

export function Journal() {
  return (
    <section className="section journal fade fade_group" id="journal">
      <div className="journal_inner wrap_1240">
        <div className="journal_title">
          <h2 className="en">お知らせ・Instagram</h2>
          <p className="desc">いろどりの最新情報・日々の様子を発信中。</p>
        </div>

        <div className="journal_list ">
          <ul className="journal_list_inner fade fade_group">
            <li className="journal_list_item">
              <p className="img">
                <img src="https://umicahi.com/journal/wp-content/uploads/2026/06/20260523_140927-1-1000x825.jpg" alt="いろどりの日々の様子" />
              </p>
              <p className="info">
                <span className="category">
                  <a href="#" rel="category tag">
                    日々の様子
                  </a>
                </span>
                <span className="date f_poppins">2026.6.3</span>
              </p>
              <div className="box_text">
                <a href="#">
                  <h3 className="title">
                    <span>ご自宅でのリハビリ風景</span>
                  </h3>
                  <p className="txt">看護師・PT・OTが連携し、その人らしい暮らしを支える日々の取り組みをご紹介します。</p>
                </a>
              </div>
            </li>
            <li className="journal_list_item">
              <p className="img">
                <img src="https://umicahi.com/journal/wp-content/uploads/2026/05/17778137436473-1000x825.jpg" alt="いろどりの日々の様子" />
              </p>
              <p className="info">
                <span className="category">
                  <a href="#" rel="category tag">
                    採用情報
                  </a>
                </span>
                <span className="date f_poppins">2026.5.27</span>
              </p>
              <div className="box_text">
                <a href="#">
                  <h3 className="title">
                    <span>スタッフを募集しています</span>
                  </h3>
                  <p className="txt">いろどりでは、訪問看護とリハビリを一緒に支える仲間を募集しています。</p>
                </a>
              </div>
            </li>
            <li className="journal_list_item">
              <p className="img">
                <img src="/assets/img/common/journal_thumbnail.jpg" alt="いろどりからのお知らせ" />
              </p>
              <p className="info">
                <span className="category">
                  <a href="#" rel="category tag">
                    お知らせ
                  </a>
                </span>
                <span className="date f_poppins">2026.5.25</span>
              </p>
              <div className="box_text">
                <a href="#">
                  <h3 className="title">
                    <span>公式LINEからご相談できます</span>
                  </h3>
                  <p className="txt">訪問看護のご相談や採用へのご応募は、公式LINEからお気軽にお問い合わせください。</p>
                </a>
              </div>
            </li>
          </ul>
        </div>
        <p className="btn_list">
          <a href="#">一覧へ</a>
        </p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer_top wrap_1240 fade fade_group">
        <div className="footer_contact cmn_contact">
          <div className="cmn_contact_title">
            <h2 className="en">CONTACT</h2>
            <p className="desc">ご相談・ご応募は公式LINEから</p>
          </div>

          <div className="cmn_contact_item cmn_contact_tel">
            <p className="icon">
              <span></span>
            </p>
            <div className="box_text">
              <h3 className="title">お電話でのご相談</h3>
              <p className="num f_pp">
                <a href="tel:0940515515">0940-51-5515</a>
              </p>
              <p className="note">[受付]　9:00 - 18:00</p>
            </div>
          </div>

          <div className="cmn_contact_item cmn_contact_mail">
            <p className="icon">
              <span></span>
            </p>
            <div className="box_text">
              <h3 className="title">公式LINEでのご相談</h3>
              <p className="btn_border">
                <a href="#">
                  <span className="arrow"></span>
                  <span className="irodori-btn-text">公式LINEへ</span>
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="footer_bnr">
          <p className="footer_bnr_item bnr_attend">
            <a href="#" target="_blank" data-label="公式LINEで相談" rel="noreferrer">
              <picture>
                <source media="(min-width:801px)" srcSet="/assets/img/common/foot_bnr_attend.jpg" />
                <source media="(max-width:800px)" srcSet="/assets/img/common/foot_bnr_attend_sp.jpg" />
                <img src="/assets/img/common/foot_bnr_attend.jpg" alt="いろどり公式LINE ご相談はこちら" />
              </picture>
            </a>
          </p>
          <p className="footer_bnr_item bnr_recruit">
            <a href="#" target="_blank" data-label="いろどり採用" rel="noreferrer">
              <picture>
                <source media="(min-width:801px)" srcSet="/assets/img/common/foot_bnr_recruit3.jpg" />
                <source media="(max-width:800px)" srcSet="/assets/img/common/foot_bnr_recruit3_sp.jpg" />
                <img src="/assets/img/common/foot_bnr_recruit3.jpg" alt="いろどり採用 スタッフ募集についてはこちら" />
              </picture>
            </a>
          </p>
        </div>
      </div>

      <div className="footer_content fade">
        <div className="footer_content_inner wrap_1240">
          <div className="footer_content_title">
            <h2 className="en">ACCESS</h2>
            <p className="desc">会社概要</p>
          </div>
          <ul className="footer_content_access">
            <li className="item01">
              <p className="img">
                <img src="/assets/img/common/foot_access_img01.jpg" alt="訪問看護ステーションいろどりの外観イメージ" />
              </p>
              <h3>訪問看護ステーション いろどり</h3>
              <p className="term">
                <span>看護</span>
                <span>リハビリテーション</span>
                <span>こころのケア</span>
                <span>在宅支援</span>
              </p>
              <p className="txt">
                〒811-4183 福岡県宗像市土穴3-2-37 1F
                <br />
                <a href="#" target="_blank" rel="noreferrer">
                  [Google Mapはこちら]
                </a>
                <br />
                [受付]　9:00 - 18:00　 <br className="br_sp" />
                [TEL]　0940-51-5515
              </p>
            </li>
            <li className="item02">
              <p className="img">
                <img src="/assets/img/common/foot_access_img02.jpg" alt="いろどり対応エリアのイメージ" />
              </p>
              <h3>対応エリア</h3>
              <p className="term">
                <span>宗像市</span>
                <span>福津市</span>
                <span>遠賀郡(一部)</span>
              </p>
              <p className="txt">
                宗像市・福津市・遠賀郡(一部)を中心に、看護師・PT・OTがご自宅へ訪問します。
                <br />
                対応可否はお住まいの地域やケア内容により異なります。
                <br />
                ご相談は公式LINEまたはお電話でお問い合わせください。
              </p>
            </li>
          </ul>

          <div className="footer_content_info">
            <h2 className="logo">
              <IrodoriLogo />
            </h2>
            <ul className="sns">
              <li className="sns_item sns_item_is">
                <a href="#" target="_blank" className="replace_img" rel="noreferrer">
                  Instagram
                </a>
              </li>
              <li className="sns_item sns_item_yt">
                <a href="#" target="_blank" className="replace_img" rel="noreferrer">
                  YouTube
                </a>
              </li>
              <li className="sns_item sns_item_fb">
                <a href="#" target="_blank" className="replace_img" rel="noreferrer">
                  Facebook
                </a>
              </li>
              <li className="sns_item sns_item_tw">
                <a href="#" target="_blank" className="replace_img" rel="noreferrer">
                  X
                </a>
              </li>
            </ul>
          </div>

          <nav className="footer_content_nav">
            <div className="footer_content_nav_inner">
              <ul className="footer_content_nav_list">
                <li className="list_item list_item01">
                  <a href="/#message">私たちについて</a>
                </li>
                <li className="list_item list_item04">
                  <a href="/#service">サービス</a>
                </li>
              </ul>
              <ul className="footer_content_nav_list">
                <li className="list_item list_item02">
                  <a href="/#staff">採用情報</a>
                </li>
                <li className="list_item list_item05">
                  <a href="/#footer">会社概要</a>
                </li>
              </ul>
              <ul className="footer_content_nav_list">
                <li className="list_item list_item03">
                  <a href="/#journal">お知らせ</a>
                </li>
                <li className="list_item list_item06">
                  <a href="#">公式LINE</a>
                </li>
              </ul>
            </div>
            <p className="copyright f_ub">&copy; 2026 いろどり（イロドリグループ）</p>
          </nav>
        </div>
      </div>
    </footer>
  );
}

export function FixedRecruitBnr() {
  return (
    <p className="bnr_recruit_fixed">
      <a href="#" target="_blank" data-label="いろどり採用 ／ 公式LINEで応募" rel="noreferrer">
        <picture>
          <source media="(min-width:801px)" srcSet="/assets/img/common/bnr_recruit2.jpg" />
          <source media="(max-width:800px)" srcSet="/assets/img/common/bnr_recruit2_sp.jpg" />
          <img src="/assets/img/common/bnr_recruit.jpg" alt="いろどり採用 公式LINEで応募" />
        </picture>
      </a>
    </p>
  );
}
