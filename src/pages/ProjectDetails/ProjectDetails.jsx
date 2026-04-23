import { useParams, useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import products from "../../data/projects";
import "./ProjectDetails.css";
import PageWrapper from "../../component/PageWrapper";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const swiperRef = useRef(null);
  const [hoverSide, setHoverSide] = useState(null);

  const productIndex = products.findIndex((p) => p.id == id);
  const product = products[productIndex];

  if (!product) return <h2 className="not-found">Not Found</h2>;

  const images = product.images || [];
  const enableLoop = images.length > 1;

  // 📲 WhatsApp link
  const phoneNumber = "201234567890"; // غير الرقم ده لرقمك
  const message = `Hello, I want to buy:
Watch: ${product.name}
Price: $${product.price}`;

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;

    if (x > rect.width / 2) {
      swiperRef.current?.slideNext();
    } else {
      swiperRef.current?.slidePrev();
    }
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    setHoverSide(x > rect.width / 2 ? "right" : "left");
  };

  return (
    <PageWrapper>
      <section className="project-page">
        <div className="container">
          <div className="project-box">

            {/* IMAGE */}
            <div className="image-section">
              <Swiper
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                spaceBetween={10}
                slidesPerView={1}
                loop={enableLoop}
              >
                {images.map((img, i) => (
                  <SwiperSlide key={i}>
                    <div
                      className="image-wrapper"
                      onMouseMove={handleMouseMove}
                      onMouseLeave={() => setHoverSide(null)}
                      onClick={handleClick}
                    >
                      <img src={img} alt={product.name} className="slide-img" />

                      <div className={`cursor ${hoverSide || ""}`}></div>

                      <div className="overlay">
                        <span>←</span>
                        <span>→</span>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* CONTENT */}
            <div className="content-section">

              <span className="tag">Luxury Watch</span>

              <h1>{product.name}</h1>

              {/* 💰 PRICE */}
              <h2 className="price">${product.price}</h2>

              <p className="desc">{product.description}</p>

              {/* 📦 EXTRA INFO */}
              <div className="info-box">
                <p>✔ Original Luxury Quality</p>
                <p>✔ Free Delivery</p>
                <p>✔ 1 Year Warranty</p>
              </div>

              {/* 🔥 BUTTONS */}
              <div className="buttons">

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  Buy on WhatsApp 📲
                </a>

              </div>

              {/* NAV */}
              <div className="nav-buttons">
                {products[productIndex - 1] && (
                  <button onClick={() => navigate(`/project/${products[productIndex - 1].id}`)}>
                    ← Previous
                  </button>
                )}

                {products[productIndex + 1] && (
                  <button onClick={() => navigate(`/project/${products[productIndex + 1].id}`)}>
                    Next →
                  </button>
                )}
              </div>

            </div>

          </div>
        </div>
      </section>
    </PageWrapper>
  );
}