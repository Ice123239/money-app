import Image from "next/image";
import moneyImage from "./assets/images/money.png";

export default function Home() {
  return (
    <main className="home-page">
      <div className="home-orbit home-orbit-pink" aria-hidden="true" />
      <div className="home-orbit home-orbit-blue" aria-hidden="true" />
      <section className="home-content" aria-labelledby="page-title">
        <div className="home-copy">
          <p className="eyebrow">Money Share App</p>
          <h1 id="page-title">เว็บคำนวณเงินที่จะหารกัน</h1>
          <p className="home-description">
            ช่วยจัดการค่าใช้จ่ายให้เป็นเรื่องง่าย แบ่งเงินได้ชัดเจนและยุติธรรม
          </p>
          <a className="share-button" href="/moneyshare">
            เริ่มคำนวณเงิน
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="home-visual">
          <div className="visual-label">แบ่งง่าย สบายใจทุกคน</div>
          <Image
            src={moneyImage}
            alt="ภาพประกอบการแบ่งเงินร่วมกัน"
            width={520}
            height={420}
            priority
          />
        </div>
      </section>
      <p className="home-footer">วางแผนค่าใช้จ่ายร่วมกันได้ในไม่กี่ขั้นตอน</p>
    </main>
  );
}