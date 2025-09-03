import React from 'react';

function Testimonials() {
  return (
    <section style={{ background: '#fff', borderRadius: '12px', boxShadow: '0 2px 12px #FFD600', padding: '2rem', marginBottom: '2.5rem' }}>
      <h3 style={{ color: '#FFD600', fontSize: '1.4rem', marginBottom: '1.5rem' }}>Customer Testimonials</h3>
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <div style={{ background: '#222', color: '#FFD600', borderRadius: '10px', padding: '1.5rem', width: '280px', boxShadow: '0 2px 8px #FFD600' }}>
          <p style={{ fontStyle: 'italic', marginBottom: '1rem' }}>
            "Rotexcellent Nigeria Ltd always delivers on time. Their petroleum products are top quality and their staff is very professional."
          </p>
          <div style={{ fontWeight: 600 }}>— Adewale, Lagos</div>
        </div>
        <div style={{ background: '#222', color: '#FFD600', borderRadius: '10px', padding: '1.5rem', width: '280px', boxShadow: '0 2px 8px #FFD600' }}>
          <p style={{ fontStyle: 'italic', marginBottom: '1rem' }}>
            "We rely on Rotexcellent for our gas supply and logistics. Their service is reliable and their team is always helpful."
          </p>
          <div style={{ fontWeight: 600 }}>— Ngozi, Abuja</div>
        </div>
        <div style={{ background: '#222', color: '#FFD600', borderRadius: '10px', padding: '1.5rem', width: '280px', boxShadow: '0 2px 8px #FFD600' }}>
          <p style={{ fontStyle: 'italic', marginBottom: '1rem' }}>
            "Excellent customer service and competitive pricing. Highly recommended for petroleum and gas needs."
          </p>
          <div style={{ fontWeight: 600 }}>— Musa, Port Harcourt</div>
        </div>
        <div style={{ background: '#222', color: '#FFD600', borderRadius: '10px', padding: '1.5rem', width: '280px', boxShadow: '0 2px 8px #FFD600' }}>
          <p style={{ fontStyle: 'italic', marginBottom: '1rem' }}>
            "Rotexcellent Nigeria Ltd is our go-to for petroleum and gas services in Benin. Their transportation is fast and reliable!"
          </p>
          <div style={{ fontWeight: 600 }}>— Osas, Benin, Edo</div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
