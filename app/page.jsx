"use client";

const services = [
  {
    icon: "浴",
    title: "精致洗护",
    text: "低敏沐浴、吹干拉毛、脚底毛修剪、肛门腺护理、指甲打磨。",
    price: "¥88 起",
  },
  {
    icon: "剪",
    title: "造型美容",
    text: "泰迪、比熊、博美、雪纳瑞等常见犬种造型，支持照片参考。",
    price: "¥168 起",
  },
  {
    icon: "护",
    title: "专项护理",
    text: "耳道清洁、牙齿护理、去浮毛、皮毛保湿、幼宠适应训练。",
    price: "¥39 起",
  },
];

const steps = [
  ["到店评估", "先检查皮肤、毛结、耳道和情绪状态，确认适合的护理方案。"],
  ["温和清洁", "使用低刺激洗护用品，水温和风力按宠物反应实时调整。"],
  ["吹干整理", "彻底吹干底层毛，减少皮肤闷湿，并完成基础修剪和香氛护理。"],
  ["护理反馈", "结束后同步毛发、皮肤、耳朵等观察结果，方便主人日常护理。"],
];

const prices = [
  ["小型犬基础洗护", "适合 10kg 以下短毛或中短毛犬。", "¥88"],
  ["中大型犬洗护", "按体重与毛量分档，含基础护理。", "¥138"],
  ["猫咪安心洗护", "独立猫间，低噪吹干，需提前预约。", "¥168"],
  ["精修造型套餐", "洗护加全身造型，适合换季焕新。", "¥228"],
];

const reviews = [
  ["我家狗狗很怕吹风，店员一直安抚，洗完毛特别蓬，脚底也修得很干净。", "芝士妈妈 · 柯基"],
  ["猫咪第一次在外面洗澡，过程比想象顺利，回家没有应激，香味也不刺鼻。", "糯米爸爸 · 银渐层"],
  ["价格说得很清楚，美容师会先沟通造型，修完和照片里想要的效果很接近。", "可乐姐姐 · 泰迪"],
];

export default function Home() {
  function handleSubmit(event) {
    event.preventDefault();
    alert("预约信息已记录，我们会尽快联系你确认时间。");
  }

  return (
    <>
      <header className="nav">
        <div className="nav-inner">
          <a className="brand" href="#top" aria-label="沐爪宠物洗护店首页">
            <span className="brand-mark">爪</span>
            <span>沐爪宠物洗护</span>
          </a>
          <nav className="nav-links" aria-label="页面导航">
            <a href="#services">服务</a>
            <a href="#process">流程</a>
            <a href="#pricing">价目</a>
            <a href="#booking">预约</a>
          </nav>
          <a className="nav-cta" href="#booking">立即预约</a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-inner">
            <div>
              <span className="eyebrow">一宠一巾 · 可视化洗护 · 低敏用品</span>
              <h1>沐爪宠物洗护</h1>
              <p className="hero-copy">
                给猫猫狗狗一个干净、松弛、香香的护理日。洗澡、美容、除毛、耳道清洁、牙齿护理，一站式搞定。
              </p>
              <div className="hero-actions">
                <a className="btn" href="#booking">预约到店</a>
                <a className="btn secondary" href="tel:13800001234">电话咨询</a>
              </div>
            </div>
            <aside className="quick-panel" aria-label="营业信息">
              <h2>今日可约</h2>
              <div className="hours">
                <div><span>营业时间</span><strong>10:00 - 21:00</strong></div>
                <div><span>小型犬洗护</span><strong>约 60 分钟</strong></div>
                <div><span>猫咪洗护</span><strong>独立安静间</strong></div>
              </div>
              <a className="btn" href="#pricing">查看套餐</a>
            </aside>
          </div>
        </section>

        <section id="services">
          <div className="wrap">
            <div className="section-head">
              <h2>适合不同毛孩子的护理服务</h2>
              <p>从基础清洁到造型修剪，每一步都按宠物体型、毛量、皮肤状态和情绪调整。</p>
            </div>
            <div className="services">
              {services.map((service) => (
                <article className="service" key={service.title}>
                  <div>
                    <div className="service-icon">{service.icon}</div>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                  </div>
                  <div className="price">{service.price}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="band" id="process">
          <div className="wrap split">
            <div className="photo-grid" aria-label="门店环境照片">
              <figure><img src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=80" alt="宠物洗护后的小狗" /></figure>
              <figure><img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=700&q=80" alt="干净明亮的宠物护理氛围" /></figure>
              <figure><img src="https://images.unsplash.com/photo-1560743641-3914f2c45636?auto=format&fit=crop&w=700&q=80" alt="等待护理的小猫" /></figure>
            </div>
            <div>
              <div className="section-head">
                <h2>护理过程透明，主人更放心</h2>
              </div>
              <div className="process">
                {steps.map(([title, text], index) => (
                  <div className="step" key={title}>
                    <div className="num">{index + 1}</div>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="pricing">
          <div className="wrap">
            <div className="section-head">
              <h2>清晰价目，不临时加价</h2>
              <p>最终价格会根据体型、毛量、毛结程度确认，到店前可先发照片预估。</p>
            </div>
            <div className="pricing">
              {prices.map(([title, text, price]) => (
                <article className="price-item" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <strong>{price}</strong>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="band">
          <div className="wrap">
            <div className="section-head">
              <h2>附近宠友这样说</h2>
              <p>小店更重视长期陪伴，每只宠物的习惯都会记录。</p>
            </div>
            <div className="reviews">
              {reviews.map(([text, name]) => (
                <article className="review" key={name}>
                  <div className="stars">★★★★★</div>
                  <p>{text}</p>
                  <strong>{name}</strong>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="booking">
          <div className="wrap booking">
            <div className="contact">
              <h2>来店前先留个档期</h2>
              <p>地址：幸福路 88 号阳光街区 1 层</p>
              <p>电话：138-0000-1234</p>
              <p>微信：muzhao-pet</p>
            </div>
            <form className="form" onSubmit={handleSubmit}>
              <h2>在线预约</h2>
              <div className="form-row">
                <div>
                  <label htmlFor="name">主人称呼</label>
                  <input id="name" name="name" placeholder="例如：小林" required />
                </div>
                <div>
                  <label htmlFor="phone">联系电话</label>
                  <input id="phone" name="phone" placeholder="请输入手机号" required />
                </div>
              </div>
              <div className="form-row">
                <div>
                  <label htmlFor="pet">宠物类型</label>
                  <select id="pet" name="pet" defaultValue="小型犬">
                    <option>小型犬</option>
                    <option>中大型犬</option>
                    <option>猫咪</option>
                    <option>其他宠物</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="service">预约服务</label>
                  <select id="service" name="service" defaultValue="基础洗护">
                    <option>基础洗护</option>
                    <option>造型美容</option>
                    <option>专项护理</option>
                    <option>到店咨询</option>
                  </select>
                </div>
              </div>
              <label htmlFor="message">备注</label>
              <textarea id="message" name="message" placeholder="可填写宠物体重、毛结情况、期望到店时间" />
              <button className="btn" type="submit">提交预约</button>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-inner">
          <span>© 2026 沐爪宠物洗护店</span>
          <span>一宠一消毒 · 预约优先 · 周末建议提前一天</span>
        </div>
      </footer>
    </>
  );
}
