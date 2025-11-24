import React from "react";
import Slider from "react-slick";

const TestimonialData = [
  {
    id: 1,
    name: "Ayesha Khan",
    text: "Excellent quality and quick delivery. I love the designs and prices!",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=faces",
  },
  {
    id: 2,
    name: "Ali Raza",
    text: "Great variety and amazing customer support. Highly recommended!",
    img: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=200&h=200&fit=crop&crop=faces",
  },
  {
    id: 3,
    name: "Sara Ahmed",
    text: "Smooth shopping experience and the products are just as shown.",
    img: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 4,
    name: "Umar Farooq",
    text: "Quality is top-notch. I keep coming back for more deals!",
    img: "https://images.unsplash.com/photo-1615109398623-88346a601842?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 5,
    name: "Hina Saeed",
    text: "Value for money and trendy collections. Loved the packaging too!",
    img: "https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const Testimonial = () => {
  var setting = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slideToscroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    cssEase: "linear",
    pauseOnHover: true,
    pauseOnFocus: true,
    responsive: [
      {
        breakpoint: 1000,
        setting: {
          slideToShow: 3,
          slideToScroll: 1,
          infinite: true,
        },
      },
      {
        breakpoint: 1024,
        setting: {
          slideToShow: 2,
          slideToScroll: 1,
          initialSlider: 2,
        },
      },
      {
        breakpoint: 640,
        setting: {
          slideToShow: 1,
          slideToScroll: 1,
        },
      },
    ],
  };
  return (
    <div className="py-10 mb-10 ">
      <div className="container">
        <div className="text-center mb-10 max-w-[700px] mx-auto">
          <p data-aos="fade-up" className="text-sm text-[#6263eb]">
            What Our Customers Are Saying
          </p>
          <h1 data-aos="fade-up" className="text-3xl font-bold text-gray-900">
            Testimonials
          </h1>
          <p data-aos="fade-up" className="text-xs text-gray-500 ">
            Real feedback from customers across Pakistan about their experience
            with ShopMe.
          </p>
        </div>
        <div data-aos="zoom-in">
          <Slider {...setting}>
            {TestimonialData.map((data) => (
              <div key={data.id} className="my-6">
                <div className="flex flex-col items-center gap-4 shadow-lg py-10 px-8 mx-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="mb-2 flex justify-center">
                    <img
                      src={data.img}
                      alt=""
                      loading="lazy"
                      className="rounded-full w-20 h-20 object-cover"
                    />
                  </div>
                  <div className="flex flex-col items-center gap-1 max-w-[650px]">
                    <p className="text-sm text-gray-700 text-center">
                      {data.text}
                    </p>
                    <h2 className="text-lg font-semibold text-gray-900">
                      {data.name}
                    </h2>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;
