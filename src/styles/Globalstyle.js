/* ─── GLOBAL STYLES ──────────────────────────────────────────────────────── */
const globalStyle = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; background: #fff; }

  .card-hover {
    transition: transform 0.32s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.32s ease;
    border-radius: 18px;
    background: #fff;
    border: 1.5px solid #f0f0f5;
    overflow: hidden;
    cursor: pointer;
    position: relative;
  }
  .card-hover:hover {
    transform: translateY(-10px);
    box-shadow: 0 24px 48px rgba(61,90,241,0.13), 0 6px 16px rgba(0,0,0,0.07);
    border-color: #d6dcff;
  }
  .card-hover:hover .card-img {
    transform: scale(1.08);
  }
  .card-img {
    transition: transform 0.5s ease;
    width: 100%; height: 210px; object-fit: cover; display: block;
  }
  .card-overlay {
    position: absolute; top: 0; left: 0; right: 0; bottom: 0;
    background: linear-gradient(180deg, transparent 40%, rgba(10,10,30,0.55) 100%);
    opacity: 0;
    transition: opacity 0.3s ease;
    border-radius: 18px 18px 0 0;
    pointer-events: none;
  }
  .card-hover:hover .card-overlay { opacity: 1; }

  .card-view-btn {
    position: absolute;
    bottom: 12px; left: 50%; transform: translateX(-50%) translateY(10px);
    background: #3d5af1; color: #fff;
    padding: 8px 22px; border-radius: 20px;
    font-size: 13px; font-weight: 700;
    opacity: 0;
    transition: opacity 0.25s ease, transform 0.25s ease;
    white-space: nowrap;
    pointer-events: none;
    border: none;
  }
  .card-hover:hover .card-view-btn {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }

  .card-wishlist {
    position: absolute; top: 12px; right: 12px;
    width: 32px; height: 32px;
    background: rgba(255,255,255,0.18);
    backdrop-filter: blur(6px);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    opacity: 0;
    transition: opacity 0.25s ease, background 0.2s;
    cursor: pointer;
    border: none;
  }
  .card-hover:hover .card-wishlist { opacity: 1; }
  .card-wishlist:hover { background: rgba(255,255,255,0.35) !important; }

  .card-badge {
    position: absolute; top: 12px; left: 12px;
    background: #fff;
    color: #1a2340;
    font-size: 11px; font-weight: 700;
    padding: 4px 10px; border-radius: 20px;
    opacity: 0;
    transform: translateY(-6px);
    transition: opacity 0.25s ease, transform 0.25s ease;
  }
  .card-hover:hover .card-badge { opacity: 1; transform: translateY(0); }

  .nav-link {
    color: #fff;
    font-size: 14px; font-weight: 500;
    background: none; border: none; cursor: pointer;
    transition: color 0.2s;
    padding: 0;
  }
  .nav-link:hover { color: #8fa3f8; }

  .search-btn {
    background: #3d5af1; color: #fff;
    padding: 14px 22px; font-size: 14px; font-weight: 700;
    border: none; cursor: pointer; flex-shrink: 0;
    transition: background 0.2s;
  }
  .search-btn:hover { background: #2a42d4; }

  .contact-card {
    border: 1.5px solid #f0f0f5; border-radius: 18px;
    padding: 20px; display: flex; flex-direction: column; gap: 16px;
    transition: box-shadow 0.2s, border-color 0.2s, transform 0.2s;
    background: #fff;
  }
  .contact-card:hover {
    box-shadow: 0 8px 32px rgba(61,90,241,0.1);
    border-color: #d6dcff;
    transform: translateY(-3px);
  }

  .accordion-row {
    border: 1.5px solid #f0f0f5; border-radius: 14px;
    margin-bottom: 12px; overflow: hidden;
    transition: box-shadow 0.2s;
  }
  .accordion-row:hover { box-shadow: 0 4px 16px rgba(61,90,241,0.07); }

  .cta-btn {
    background: transparent; border: 2px solid #ffffff;
    color: #ffffff; border-radius: 12px;
    padding: 12px 40px; font-size: 15px; font-weight: 700;
    cursor: pointer; transition: all 0.2s;
    font-family: 'DM Sans', sans-serif;
  }
  .cta-btn:hover { background: #fff; color: #4361ee; }

  .arrow-btn {
    width: 40px; height: 40px; border: 1.5px solid #e5e7eb;
    border-radius: 10px; background: #fff; font-size: 20px;
    cursor: pointer; color: #6b7280; display: flex; align-items: center;
    justify-content: center; transition: all 0.2s;
  }
  .arrow-btn:hover:not(:disabled) { background: #eef0ff; border-color: #d6dcff; color: #3d5af1; }
  .arrow-btn:disabled { opacity: 0.28; cursor: not-allowed; }
`;

export default globalStyle;