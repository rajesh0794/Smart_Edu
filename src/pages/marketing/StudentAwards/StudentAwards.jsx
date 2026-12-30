import React from 'react';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import './awards.css';

const StudentAvatar = ({ name, size = 96, bg = '#dcfce7', color = '#166534' }) => {
  const initials = String(name || 'S')
    .split(/[\s–-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');

  return (
    <div
      className="avatar-wrapper-white"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        background: `linear-gradient(135deg, ${bg} 0%, #ffffff 100%)`,
        color,
        fontWeight: 800,
        fontSize: `${Math.round(size * 0.32)}px`,
        border: `2px solid ${bg}`,
      }}
      aria-label={name}
    >
      {initials}
    </div>
  );
};

const StarsIllustration = () => (
  <svg viewBox="0 0 280 220" width="260" height="205" role="img" aria-label="Golden Stars">
    <path
      d="M140 16l22 45 50 7-36 35 9 49-45-23-45 23 9-49-36-35 50-7L140 16z"
      fill="#f59e0b"
      stroke="#d97706"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path
      d="M52 108l11 22 24 4-17 17 4 24-22-11-22 11 4-24-17-17 24-4 11-22z"
      fill="#fbbf24"
      stroke="#d97706"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M228 108l11 22 24 4-17 17 4 24-22-11-22 11 4-24-17-17 24-4 11-22z"
      fill="#fbbf24"
      stroke="#d97706"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle cx="92" cy="48" r="6" fill="#fcd34d" />
    <circle cx="192" cy="52" r="5" fill="#fcd34d" />
    <circle cx="140" cy="192" r="7" fill="#fde68a" />
  </svg>
);

const StudentAwards = () => {
  const sportsWinners = [
    { name: 'Ashwin Ram – 2024', grade: '7th Class', bg: '#e0e7ff', color: '#3730a3' },
    { name: 'Raju – 2024', grade: '6th Class', bg: '#dcfce7', color: '#166534' },
    { name: 'Ansh – 2024', grade: '9th Class', bg: '#fef3c7', color: '#92400e' },
    { name: 'Akshay – 2024', grade: '10th Class', bg: '#fce7f3', color: '#9d174d' },
    { name: 'Rajesh – 2024', grade: '8th Class', bg: '#e0f2fe', color: '#075985' },
    { name: 'Ashwin – 2024', grade: '9th Class', bg: '#ede9fe', color: '#5b21b6' },
  ];

  return (
    <div className="awards-page">
      <Navbar />

      <header className="awards-hero">
        <div className="hero-content">
          <h1>
            Improve, and <br />
            Succeed Smarter <br />
            with <span className="text-highlight">SmartEdu.</span>
          </h1>
          <a href="#academic-awards" className="black-pill-btn">
            Learn More
          </a>
        </div>
      </header>

      <section id="academic-awards" className="section-container bg-white">
        <div className="content-wrapper text-center">
          <h2 className="section-title">10th Academic Awards</h2>
          <p className="section-desc green-text">
            Our school proudly honors academic excellence by recognizing toppers and high achievers across all grades.
            Students who secure top ranks in examinations are celebrated for their dedication, discipline, and hard work.
          </p>

          <div className="winners-grid-3">
            <div className="winner-card">
              <StudentAvatar name="Suraj Dev" size={110} bg="#fef3c7" color="#92400e" />
              <div className="rank-badge">1</div>
              <h3>Suraj Dev – 2024</h3>
            </div>
            <div className="winner-card">
              <StudentAvatar name="Agastya" size={110} bg="#e0e7ff" color="#3730a3" />
              <div className="rank-badge">2</div>
              <h3>Agastya – 2024</h3>
            </div>
            <div className="winner-card">
              <StudentAvatar name="Ananya" size={110} bg="#fce7f3" color="#9d174d" />
              <div className="rank-badge">3</div>
              <h3>Ananya – 2024</h3>
            </div>
          </div>
        </div>
      </section>

      <section className="section-container bg-beige">
        <div className="content-wrapper">
          <h2 className="section-title text-center">Talent &amp; Skill Awards</h2>
          <div className="split-layout">
            <div className="text-side">
              <ul className="award-list">
                <li><strong>Artistic Excellence Award</strong> – Recognizes students who demonstrate exceptional creativity, imagination, and skill in visual and performing arts.</li>
                <li><strong>Outstanding Athlete &amp; Sportsmanship Award</strong> – Honors students who excel in sports while displaying discipline, teamwork, and fair play.</li>
                <li><strong>Technology Whiz Award</strong> – Awarded to students who show strong aptitude in technology, digital tools, and innovative problem-solving.</li>
                <li><strong>Best Public Speaking &amp; Storytelling Award</strong> – Celebrates students with outstanding communication skills, confidence, and expressive ability.</li>
              </ul>
            </div>
            <div className="img-side">
              <StarsIllustration />
            </div>
          </div>
        </div>
      </section>

      <section className="section-container bg-grey">
        <div className="content-wrapper">
          <h2 className="section-title text-center">Effort &amp; Attitude Awards</h2>
          <div className="split-layout">
            <div className="text-side">
              <ul className="award-list green-bullets">
                <li><strong>Most Dedicated Learner Award</strong> – Recognizes students who consistently show commitment, perseverance, and a strong work ethic.</li>
                <li><strong>Positive Attitude Award</strong> – Honors students who display optimism, respect, and a supportive mindset toward peers and teachers.</li>
                <li><strong>Best Improvement Award</strong> – Awarded to students who demonstrate remarkable progress through sustained effort and determination.</li>
                <li><strong>Role Model Award</strong> – Celebrates students who lead by example with discipline, responsibility, and positive behaviour.</li>
              </ul>
            </div>
            <div className="img-side">
              <div className="winner-circle-card">
                <StudentAvatar name="Suraj Devan" size={180} bg="#dcfce7" color="#166534" />
                <h3>Suraj Devan – 2024</h3>
                <p>9th Class</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-container bg-cream">
        <div className="content-wrapper text-center">
          <h2 className="section-title">Attendance &amp; Participation Awards</h2>
          <p className="section-desc green-text">
            Perfect Attendance Award – Recognizes students who maintain 100% attendance, reflecting discipline and responsibility.
            All-Round Participation Award – Celebrates students who enthusiastically take part in academics, sports, cultural, and co-curricular activities.
          </p>
          <div className="winners-grid-2">
            <div className="winner-card-simple">
              <StudentAvatar name="Ashwin" size={132} bg="#e0f2fe" color="#075985" />
              <h3>Ashwin – 2024</h3>
              <p>7th Class</p>
            </div>
            <div className="winner-card-simple">
              <StudentAvatar name="Eshana" size={132} bg="#fae8ff" color="#86198f" />
              <h3>Eshana – 2024</h3>
              <p>8th Class</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-container bg-purple">
        <div className="content-wrapper text-center">
          <h2 className="section-title">Sports Awards</h2>
          <ul className="award-list-center green-text">
            <li>Cricket Excellence Award – Recognizes performance, teamwork, and sportsmanship in cricket at school levels.</li>
            <li>Kabaddi Champion Award – Honors students who demonstrate strength, agility, strategy, and leadership in kabaddi.</li>
            <li>Volleyball Achievement Award – Awarded to students who excel in volleyball through skill, coordination, and team spirit.</li>
          </ul>

          <div className="winners-grid-6">
            {sportsWinners.map((student) => (
              <div className="winner-card-mini" key={student.name + student.grade}>
                <StudentAvatar name={student.name} size={96} bg={student.bg} color={student.color} />
                <h4>{student.name}</h4>
                <p>{student.grade}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-container bg-light-green">
        <div className="content-wrapper">
          <h2 className="section-title text-center">Leadership &amp; Teamwork Awards</h2>
          <div className="split-layout">
            <div className="text-side">
              <ul className="award-list green-bullets">
                <li><strong>Leadership Excellence Award</strong> – Recognizes students who demonstrate strong leadership qualities, responsibility, and the ability to guide and inspire others.</li>
                <li><strong>Teamwork &amp; Collaboration Award</strong> – Honors students who work effectively with peers, show cooperation, and contribute positively to group success.</li>
                <li><strong>Friendship Builder Award</strong> – Celebrates students who foster positive relationships, promote inclusiveness, and create a supportive school community.</li>
              </ul>
            </div>
            <div className="img-side">
              <div className="winner-circle-card">
                <StudentAvatar name="Aadhira" size={180} bg="#fef3c7" color="#92400e" />
                <h3>Aadhira – 2024</h3>
                <p>10th Class</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default StudentAwards;
