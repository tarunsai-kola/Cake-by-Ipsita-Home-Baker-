import React from 'react';

const NutritionSection = () => {
  return (
    <section id="nutrition" className="nutrition-grid" style={{ alignItems: 'center' }}>
      <div className="nutrition-label" style={{
        backgroundColor: '#fff',
        color: '#000',
        padding: '2rem',
        borderRadius: '8px',
        width: '100%',
        maxWidth: '400px',
        margin: '0 auto',
        fontFamily: "Helvetica, Arial, sans-serif"
      }}>
        <h3 style={{ fontSize: '2.5rem', fontWeight: 900, borderBottom: '10px solid #000', marginBottom: '0.25rem' }}>Nutrition Facts</h3>
        <p style={{ fontWeight: 700, borderBottom: '1px solid #000', paddingBottom: '0.25rem', marginBottom: '0.5rem' }}>1 Slice (120g)</p>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '5px solid #000', paddingBottom: '0.25rem', marginBottom: '1rem' }}>
          <div>
            <p style={{ fontWeight: 700, fontSize: '1rem', margin: 0 }}>Amount Per Serving</p>
            <h4 style={{ fontSize: '2rem', fontWeight: 900, margin: 0, lineHeight: 1 }}>Calories</h4>
          </div>
          <span style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1 }}>320</span>
        </div>

        <div style={{ paddingBottom: '4px', borderBottom: '1px solid #000', marginBottom: '4px', display: 'flex', justifyContent: 'flex-end' }}>
          <span style={{ fontWeight: 700, fontSize: '0.875rem' }}>% Daily Value*</span>
        </div>

        {[
          { label: 'Total Fat', value: '18g', percent: '23%', bold: true },
          { label: 'Saturated Fat', value: '10g', percent: '50%', indent: true },
          { label: 'Cholesterol', value: '65mg', percent: '22%', bold: true },
          { label: 'Sodium', value: '110mg', percent: '5%', bold: true },
          { label: 'Total Carbohydrate', value: '35g', percent: '13%', bold: true },
          { label: 'Dietary Fiber', value: '3g', percent: '11%', indent: true },
          { label: 'Total Sugars', value: '22g', indent: true },
          { label: 'Protein', value: '6g', bold: true, thick: true }
        ].map((item, idx) => (
          <div key={idx} style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            borderBottom: item.thick ? '5px solid #000' : '1px solid #000', 
            padding: '4px 0',
            paddingLeft: item.indent ? '1rem' : '0'
          }}>
            <span>{item.bold ? <span style={{ fontWeight: 700 }}>{item.label}</span> : item.label} {item.value}</span>
            <span style={{ fontWeight: 700 }}>{item.percent}</span>
          </div>
        ))}

        <p style={{ fontSize: '0.75rem', marginTop: '1rem', color: '#666', lineHeight: 1.4 }}>
          * The % Daily Value (DV) tells you how much a nutrient in a serving of food contributes to a daily diet. 2,000 calories a day is used for general nutrition advice.
        </p>

      </div>
      
      <div className="nutrition-text-col">
        <h2 className="section-title">Transparent Nutrition</h2>
        <p className="nutrition-para">
          We believe you should know exactly what goes into your body. Our recipes are optimized to 
          reduce unnecessary sugars while maintaining the rich, full-bodied flavors you expect from a premium dessert.
        </p>
        <p className="nutrition-accent">
          100% Eggless. No hidden preservatives.
        </p>
      </div>

      <style>{`
        .nutrition-text-col {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .nutrition-para {
          font-size: 1.125rem;
          line-height: 1.8;
          color: var(--text-secondary);
          font-weight: 300;
        }
        .nutrition-accent {
          color: var(--accent-color);
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        /* ── Mobile: center everything ── */
        @media (max-width: 768px) {
          .nutrition-text-col {
            align-items: center;
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
};

export default NutritionSection;
