import React from 'react';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import './awards.css';

// Placeholder image for the silhouette avatars
const AVATAR_URL = "https://cdn-icons-png.flaticon.com/512/149/149071.png"; 
// Placeholder for the stars image
const STARS_URL = "https://img.freepik.com/free-vector/golden-stars-collection_1017-6490.jpg?w=740";

const StudentAwards = () => {

  // Data for Sports Awards Section
  const sportsWinners = [
    { name: "Ashwin ram – 2024", grade: "7th Class" },
    { name: "Raju– 2024", grade: "6th Class" },
    { name: "Ansh – 2024", grade: "9th Class" },
    { name: "Akshay – 2024", grade: "10th Class" },
    { name: "Rajesh – 2024", grade: "8th Class" },
    { name: "Ashwin – 2024", grade: "9th Class" },
  ];

  return (
    <div className="awards-page">
      <Navbar />

      {/* --- 1. HERO SECTION (Green Gradient) --- */}
      <header className="awards-hero">
        <div className="hero-content">
          <h1>
            Improve, and <br />
            Succeed Smarter <br />
            with <span className="text-white">SmartEdu.</span>
          </h1>
          <button className="black-pill-btn">Learn More</button>
        </div>
      </header>

      {/* --- 2. 10TH ACADEMIC AWARDS (White Background) --- */}
      <section className="section-container bg-white">
        <div className="content-wrapper text-center">
          <h2 className="section-title">10th Academic Awards</h2>
          <p className="section-desc green-text">
            Our school proudly honors academic excellence by recognizing toppers and high achievers across all grades. 
            Students who secure top ranks in examinations are celebrated for their dedication, discipline, and hard work.
          </p>
          
          {/* No white wrapper needed here because the section background is already white */}
          <div className="winners-grid-3">
            <div className="winner-card">
              <img src={AVATAR_URL} alt="Rank 1" className="avatar silhouette" />
              <div className="rank-badge">1</div>
              <h3>Suraj Dev – 2024</h3>
            </div>
            <div className="winner-card">
              <img src={AVATAR_URL} alt="Rank 2" className="avatar silhouette" />
              <div className="rank-badge">2</div>
              <h3>Agastya – 2024</h3>
            </div>
            <div className="winner-card">
              <img src={AVATAR_URL} alt="Rank 3" className="avatar silhouette" />
              <div className="rank-badge">3</div>
              <h3>Ananya – 2024</h3>
            </div>
          </div>
        </div>
      </section>

      {/* --- 3. TALENT & SKILL AWARDS (Beige Background) --- */}
      <section className="section-container bg-beige">
        <div className="content-wrapper">
          <h2 className="section-title text-center">Talent & Skill Awards</h2>
          <div className="split-layout">
            <div className="text-side">
              <ul className="award-list">
                <li><strong>Artistic Excellence Award</strong> – Recognizes students who demonstrate exceptional creativity, imagination, and skill in visual and performing arts.</li>
                <li><strong>Outstanding Athlete & Sportsmanship Award</strong> – Honors students who excel in sports while displaying discipline, teamwork, and fair play.</li>
                <li><strong>Technology Whiz Award</strong> – Awarded to students who show strong aptitude in technology, digital tools, and innovative problem-solving.</li>
                <li><strong>Best Public Speaking & Storytelling Award</strong> – Celebrates students with outstanding communication skills, confidence, and expressive ability.</li>
              </ul>
            </div>
            <div className="img-side">
              <img src={STARS_URL} alt="Golden Stars" className="feature-img" />
            </div>
          </div>
        </div>
      </section>

      {/* --- 4. EFFORT & ATTITUDE AWARDS (Grey Background) --- */}
      <section className="section-container bg-grey">
        <div className="content-wrapper">
          <h2 className="section-title text-center">Effort & Attitude Awards</h2>
          <div className="split-layout">
            <div className="text-side">
              <ul className="award-list green-bullets">
                <li><strong>Most Dedicated Learner Award</strong> – Recognizes students who consistently show commitment, perseverance, and a strong work ethic.</li>
                <li><strong>Positive Attitude Award</strong> – Honors students who display optimism, respect, and a supportive mindset toward peers and teachers.</li>
                <li><strong>Best Improvement Award</strong> – Awarded to students who demonstrate remarkable progress through sustained effort and determination.</li>
                <li><strong>Role Model Award</strong> – Celebrates students who lead by example with discipline, responsibility, and positive behaviour.</li>
              </ul>
            </div>
            <div className="img-side center-content">
              <div className="winner-circle-card">
                 {/* White Wrapper added */}
                 <div className="avatar-wrapper-white">
                    <img src={AVATAR_URL} alt="Suraj Devan" className="avatar-circle" />
                 </div>
                 <h3>Suraj Devan – 2024</h3>
                 <p>9th Class</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- 5. ATTENDANCE & PARTICIPATION (Cream Background) --- */}
      <section className="section-container bg-cream">
        <div className="content-wrapper text-center">
          <h2 className="section-title">Attendance & Participation Awards</h2>
          <p className="section-desc green-text">
            Perfect Attendance Award – Recognizes students who maintain 100% attendance, reflecting discipline and responsibility.
            All-Round Participation Award – Celebrates students who enthusiastically take part in academics, sports, cultural, and co-curricular activities.
          </p>
          <div className="winners-grid-2">
            <div className="winner-card-simple">
              {/* White Wrapper added */}
              <div className="avatar-wrapper-white">
                 <img src={AVATAR_URL} alt="Ashwin" className="avatar-circle-small" />
              </div>
              <h3>Ashwin – 2024</h3>
              <p>7th Class</p>
            </div>
            <div className="winner-card-simple">
              {/* White Wrapper added */}
              <div className="avatar-wrapper-white">
                 <img src={AVATAR_URL} alt="Eshana" className="avatar-circle-small" />
              </div>
              <h3>Eshana – 2024</h3>
              <p>8th Class</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- 6. SPORTS AWARDS (Light Purple Background) --- */}
      <section className="section-container bg-purple">
        <div className="content-wrapper text-center">
          <h2 className="section-title">Sport's Awards</h2>
          <ul className="award-list-center green-text">
             <li>Cricket Excellence Award – Recognizes performance, teamwork, and sportsmanship in cricket at schools and levels.</li>
             <li>Kabaddi Champion Award – Honors students who demonstrate strength, agility, strategy, and leadership in kabaddi.</li>
             <li>Volleyball Achievement Award – Awarded to students who excel in volleyball through skill, coordination, and team spirit.</li>
          </ul>
          
          <div className="winners-grid-6">
            {sportsWinners.map((student, index) => (
              <div className="winner-card-mini" key={index}>
                {/* White Wrapper added */}
                <div className="avatar-wrapper-white">
                  <img src={AVATAR_URL} alt={student.name} className="avatar-circle-mini" />
                </div>
                <h4>{student.name}</h4>
                <p>{student.grade}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 7. LEADERSHIP & TEAMWORK (Light Green Background) --- */}
      <section className="section-container bg-light-green">
        <div className="content-wrapper">
          <h2 className="section-title text-center">Leadership & Teamwork Awards</h2>
          <div className="split-layout">
            <div className="text-side">
              <ul className="award-list green-bullets">
                <li><strong>Leadership Excellence Award</strong> – Recognizes students who demonstrate strong leadership qualities, responsibility, and the ability to guide and inspire others.</li>
                <li><strong>Teamwork & Collaboration Award</strong> – Honors students who work effectively with peers, show cooperation, and contribute positively to group success.</li>
                <li><strong>Friendship Builder Award</strong> – Celebrates students who foster positive relationships, promote inclusiveness, and create a supportive school community.</li>
              </ul>
            </div>
            <div className="img-side center-content">
               <div className="winner-circle-card">
                 {/* White Wrapper added */}
                 <div className="avatar-wrapper-white">
                    <img src={AVATAR_URL} alt="Aadhira" className="avatar-circle" />
                 </div>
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