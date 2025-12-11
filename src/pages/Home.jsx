import React, { useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  Calendar, 
  CheckCircle, 
  DollarSign, 
  Shield, 
  Users, 
  TrendingUp,
  Star,
  ChevronDown,
  ChevronUp,
  Target,
  Eye,
  BarChart3,
  Home,
  Clock,
  X,
  ThumbsUp,
  Meh,
  ThumbsDown,
  Play,
  Pause
} from 'lucide-react';

// Landing Page Component
function LandingPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [isPlayingMobile, setIsPlayingMobile] = useState(true);
  const [isPlayingDesktop, setIsPlayingDesktop] = useState(true);
  const videoRefMobile = useRef(null);
  const videoRefDesktop = useRef(null);
  const navigate = useNavigate();
  const [daysLeft, setDaysLeft] = useState(0);

  // Calculate days left in current month
  React.useEffect(() => {
    const calculateDaysLeft = () => {
      const now = new Date();
      const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);
      const days = lastDay.getDate() - now.getDate();
      setDaysLeft(days);
    };
    
    calculateDaysLeft();
    const interval = setInterval(calculateDaysLeft, 3600000); // Update every hour
    
    return () => clearInterval(interval);
  }, []);

  // Show popup after 10 seconds
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  // Try to unmute on first user interaction - only the visible video
  React.useEffect(() => {
    const handleFirstInteraction = () => {
      // Check which video is visible and unmute only that one
      const isMobile = window.innerWidth < 768;
      
      if (isMobile && videoRefMobile.current && videoRefMobile.current.muted) {
        videoRefMobile.current.muted = false;
      } else if (!isMobile && videoRefDesktop.current && videoRefDesktop.current.muted) {
        videoRefDesktop.current.muted = false;
      }
    };

    // Listen for any user interaction
    window.addEventListener('click', handleFirstInteraction, { once: true });
    window.addEventListener('touchstart', handleFirstInteraction, { once: true });
    window.addEventListener('scroll', handleFirstInteraction, { once: true });

    return () => {
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
      window.removeEventListener('scroll', handleFirstInteraction);
    };
  }, []);

  // Load calendar embed script when calendar is shown
  React.useEffect(() => {
    if (showCalendar) {
      const script = document.createElement('script');
      script.src = 'https://link.msgsndr.com/js/form_embed.js';
      script.type = 'text/javascript';
      script.async = true;
      document.body.appendChild(script);
      
      return () => {
        if (document.body.contains(script)) {
            document.body.removeChild(script);
        }
      };
    }
  }, [showCalendar]);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const closePopup = () => {
    setShowPopup(false);
  };

  const scrollToSchedule = () => {
    const element = document.getElementById('schedule-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScheduleClick = () => {
    setShowPopup(false);
    setShowCalendar(true); // Changed from scrollToSchedule() to setShowCalendar(true)
  };

  const openCalendar = () => {
    setShowCalendar(true);
  };

  const closeCalendar = () => {
    setShowCalendar(false);
  };

  const togglePlayPauseMobile = () => {
    if (videoRefMobile.current) {
      if (isPlayingMobile) {
        videoRefMobile.current.pause();
        setIsPlayingMobile(false);
      } else {
        videoRefMobile.current.play();
        setIsPlayingMobile(true);
      }
    }
  };

  const togglePlayPauseDesktop = () => {
    if (videoRefDesktop.current) {
      if (isPlayingDesktop) {
        videoRefDesktop.current.pause();
        setIsPlayingDesktop(false);
      } else {
        videoRefDesktop.current.play();
        setIsPlayingDesktop(true);
      }
    }
  };

  const faqs = [
    {
      question: "Is this really free?",
      answer: "Yes, 100% free with no strings attached. We believe in proving our value before asking for your business."
    },
    {
      question: "What if I'm happy with my current manager?",
      answer: "Great! But 87% of \"happy\" investors discover they're overpaying by 20-40%. Knowledge is power."
    },
    {
      question: "I self-manage. Is this still valuable?",
      answer: "Absolutely. We'll show you strategies that even experienced self-managers miss."
    },
    {
      question: "What areas do you serve?",
      answer: "All of South Florida - Miami-Dade, Broward, Palm Beach counties."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Calendar Booking Popup */}
      {showCalendar && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-4 max-w-4xl w-full mx-4 relative shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              onClick={closeCalendar}
              className="absolute top-4 right-4 z-10 text-gray-400 hover:text-gray-600 transition-colors bg-white rounded-full p-2 shadow-lg"
            >
              <X size={24} />
            </button>
            
            <div className="w-full h-[80vh]">
              <iframe 
                src="https://api.leadconnectorhq.com/widget/booking/FirfGBL8T3hbumVlHuTj" 
                style={{width: '100%', height: '100%', border: 'none', overflow: 'hidden'}} 
                scrolling="no" 
                id="FirfGBL8T3hbumVlHuTj_1759957906280"
                title="Book Appointment"
              />
            </div>
          </div>
        </div>
      )}

      {/* Exit Intent Popup */}
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 relative shadow-2xl">
            <button
              onClick={closePopup}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={24} />
            </button>
            
            <div className="text-center">
              <div className="mb-6">
                <Clock size={64} className="text-red-500 mx-auto mb-4" />
              </div>
              
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Wait! Don't Leave Money on the Table
              </h2>
              
              <p className="text-gray-600 mb-8 text-lg">
                Get your FREE property analysis and discover the hidden costs bleeding your profits.
              </p>
              
              <div className="space-y-3">
                <button
                  onClick={handleScheduleClick}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-4 px-6 rounded-lg font-bold text-lg hover:from-purple-700 hover:to-pink-600 transition-all transform hover:scale-105"
                >
                  Claim My Free Analysis
                </button>
                
                <button
                  onClick={closePopup}
                  className="w-full bg-gray-100 text-gray-600 py-3 px-6 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                >
                  Maybe Later
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-purple-600 via-purple-700 to-pink-500 text-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-yellow-400 text-black px-4 py-2 rounded-full inline-block text-sm font-bold mb-6">
                🎯 FREE 30-MINUTE PROPERTY ANALYSIS
              </div>
              <h1 className="text-5xl font-bold mb-6 leading-tight font-roboto-condensed">
                Your Florida Property Manager is Costing You Thousands. Here's Proof.
              </h1>
              <p className="text-xl mb-8 text-purple-100">
                93% of Real Estate Investors Don't Know They're Losing $15,000+ Annually to Hidden Fees, Inflated Maintenance Markups, and Incompetent Management
              </p>
              
              {/* Video - Mobile only, under subheadline */}
              <div className="md:hidden mb-8">
                <div className="bg-gray-800 rounded-lg aspect-video overflow-hidden relative">
                  <video
                    ref={videoRefMobile}
                    className="w-full h-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    onPlay={() => setIsPlayingMobile(true)}
                    onPause={() => setIsPlayingMobile(false)}
                  >
                    <source src="https://mpypysymoauwwyjqtwxr.supabase.co/storage/v1/object/public/uploads/tpmd_landing_page_v1%20(540p).mp4" type="video/mp4" />
                  </video>
                  <button
                    onClick={togglePlayPauseMobile}
                    className="absolute bottom-4 right-4 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-3 rounded-full transition-all"
                  >
                    {isPlayingMobile ? <Pause size={24} /> : <Play size={24} />}
                  </button>
                </div>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="hidden md:flex items-center">
                  <CheckCircle className="text-yellow-400 mr-3" size={20} />
                  <span>Personal Strategy Session with Sivan, Founder</span>
                </div>
                <div className="hidden md:flex items-center">
                  <CheckCircle className="text-yellow-400 mr-3" size={20} />
                  <span>15 Years as an Investor | Managed 500+ Properties</span>
                </div>
                <div className="hidden md:flex items-center">
                  <CheckCircle className="text-yellow-400 mr-3" size={20} />
                  <span>Saved Clients $2.3M+ in Hidden Costs</span>
                </div>
              </div>
              <button 
                onClick={scrollToSchedule}
                className="bg-yellow-400 text-black px-8 py-4 rounded-lg text-lg font-bold hover:bg-yellow-300 transform hover:scale-105 transition-all"
              >
                SCHEDULE YOUR FREE ANALYSIS NOW
              </button>
              
              <div className="md:hidden mt-8 space-y-4">
                <div className="flex items-center">
                  <CheckCircle className="text-yellow-400 mr-3" size={20} />
                  <span>Personal Strategy Session with Sivan, Founder</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="text-yellow-400 mr-3" size={20} />
                  <span>15 Years as an Investor | Managed 500+ Properties</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="text-yellow-400 mr-3" size={20} />
                  <span>Saved Clients $2.3M+ in Hidden Costs</span>
                </div>
              </div>
            </div>
            
            {/* Desktop video - Right side */}
            <div className="hidden md:block relative">
              <div className="bg-gray-800 rounded-lg aspect-video overflow-hidden shadow-2xl relative">
                <video
                  ref={videoRefDesktop}
                  className="w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  onPlay={() => setIsPlayingDesktop(true)}
                  onPause={() => setIsPlayingDesktop(false)}
                >
                  <source src="https://mpypysymoauwwyjqtwxr.supabase.co/storage/v1/object/public/uploads/tpmd_landing_page_v1%20(540p).mp4" type="video/mp4" />
                </video>
                <button
                  onClick={togglePlayPauseDesktop}
                  className="absolute bottom-4 right-4 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-4 rounded-full transition-all"
                >
                  {isPlayingDesktop ? <Pause size={28} /> : <Play size={28} />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* What You'll Discover Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          {/* Logo */}
          <div className="text-center mb-8">
            <img 
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68c82d8a2248954ab335ceec/e2cb0e00f_Screenshot_2025-09-18_at_190805-removebg-preview.png" 
              alt="The Property Management Doctor"
              className="h-24 md:h-32 w-auto mx-auto"
            />
          </div>
          
          <h2 className="text-4xl font-bold text-center text-purple-600 mb-16 font-roboto-condensed">
            What You'll Discover in Your Free Session
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Eye size={40} />,
                title: "The Hidden Fee Audit™",
                description: "Expose the 20-50% maintenance markups and surprise costs bleeding your profits"
              },
              {
                icon: <BarChart3 size={40} />,
                title: "Your True Market Rate Analysis",
                description: "See exactly how much you're overpaying compared to what you SHOULD pay"
              },
              {
                icon: <TrendingUp size={40} />,
                title: "3 Immediate Profit Boosters",
                description: "Actionable steps to save $300-500/month starting tomorrow"
              },
              {
                icon: <Target size={40} />,
                title: "Custom Investment Protection Plan",
                description: "Strategies from managing $50M+ in Florida real estate"
              }
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-purple-600 mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Limited Time Offer Section - Value Stacking */}
      <div className="py-20 bg-gradient-to-br from-red-600 via-red-700 to-orange-600 text-white relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-yellow-400 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-400 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          {/* Urgency Banner */}
          <div className="text-center mb-8">
            <div className="inline-block bg-yellow-400 text-black px-6 py-3 rounded-full font-bold text-lg mb-4 animate-bounce">
              ⚡ LIMITED TIME OFFER - EXPIRES IN {daysLeft} DAYS ⚡
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-4 font-roboto-condensed">
              An Offer You Can't Refuse
            </h2>
            <p className="text-2xl text-red-100">
              New Clients Only - This Month Only
            </p>
          </div>

          {/* Value Stack */}
          <div className="bg-white text-gray-800 rounded-3xl p-8 md:p-12 shadow-2xl mb-8 border-8 border-yellow-400">
            <h3 className="text-3xl font-bold text-center text-red-600 mb-8 font-roboto-condensed">
              Sign Up This Month & Get:
            </h3>
            
            <div className="space-y-6 mb-8">
              {/* Item 1 */}
              <div className="flex items-start p-6 bg-gradient-to-r from-green-50 to-green-100 rounded-xl border-2 border-green-300 transform hover:scale-105 transition-transform">
                <div className="flex-shrink-0 w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-xl mr-4">
                  1
                </div>
                <div className="flex-grow">
                  <h4 className="text-xl font-bold text-gray-800 mb-2">NO Onboarding Fee</h4>
                  <p className="text-gray-600">Complete property setup & documentation - normally $350</p>
                </div>
                <div className="text-right ml-4">
                  <div className="text-gray-400 line-through text-lg">$350</div>
                  <div className="text-green-600 font-bold text-2xl">FREE</div>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex items-start p-6 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl border-2 border-blue-300 transform hover:scale-105 transition-transform">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-xl mr-4">
                  2
                </div>
                <div className="flex-grow">
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Eviction Protection - On Us</h4>
                  <p className="text-gray-600">If needed, we cover ALL eviction costs for the first year</p>
                </div>
                <div className="text-right ml-4">
                  <div className="text-gray-400 line-through text-lg">$650</div>
                  <div className="text-blue-600 font-bold text-2xl">FREE</div>
                </div>
              </div>

              {/* Item 3 */}
              <div className="flex items-start p-6 bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl border-2 border-purple-300 transform hover:scale-105 transition-transform">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold text-xl mr-4">
                  3
                </div>
                <div className="flex-grow">
                  <h4 className="text-xl font-bold text-gray-800 mb-2">NO Lease Renewal Fee</h4>
                  <p className="text-gray-600">First lease renewal completely free - typically 1 month's rent</p>
                </div>
                <div className="text-right ml-4">
                  <div className="text-gray-400 line-through text-lg">$2,000+</div>
                  <div className="text-purple-600 font-bold text-2xl">FREE</div>
                </div>
              </div>

              {/* Item 4 */}
              <div className="flex items-start p-6 bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl border-2 border-orange-300 transform hover:scale-105 transition-transform">
                <div className="flex-shrink-0 w-12 h-12 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold text-xl mr-4">
                  4
                </div>
                <div className="flex-grow">
                  <h4 className="text-xl font-bold text-gray-800 mb-2">2 Months FREE Management</h4>
                  <p className="text-gray-600">No management fees for your first 2 months (8% of rent value)</p>
                </div>
                <div className="text-right ml-4">
                  <div className="text-gray-400 line-through text-lg">$600-$1,000+</div>
                  <div className="text-orange-600 font-bold text-2xl">FREE</div>
                </div>
              </div>
            </div>

            {/* Total Value */}
            <div className="border-t-4 border-dashed border-gray-300 pt-8">
              <div className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 p-8 rounded-2xl text-center">
                <p className="text-2xl font-bold text-white mb-2">TOTAL VALUE IF YOU ACT NOW:</p>
                <div className="flex items-center justify-center gap-4">
                  <span className="text-4xl text-white line-through opacity-75">$3,600 - $4,000+</span>
                  <span className="text-6xl font-bold text-white animate-pulse">FREE</span>
                </div>
                <p className="text-xl text-white mt-4 font-semibold">
                  🎁 You Save Up To $4,000+ Just By Starting This Month!
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="text-center mt-8">
              <button 
                onClick={openCalendar}
                className="bg-gradient-to-r from-red-600 to-orange-600 text-white px-12 py-6 rounded-full text-2xl font-bold hover:from-red-700 hover:to-orange-700 transform hover:scale-110 transition-all shadow-2xl animate-pulse"
              >
                🔥 CLAIM YOUR $4,000 BONUS NOW 🔥
              </button>
              <p className="text-red-600 font-bold mt-4 text-lg">
                ⏰ Only {daysLeft} Days Left in This Offer!
              </p>
            </div>
          </div>

          {/* Social Proof */}
          <div className="text-center">
            <p className="text-lg text-red-200">
              ⭐ Don't Miss Out - This Resets Next Month
            </p>
          </div>
        </div>
      </div>

      {/* Why Different Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-purple-600 mb-4 font-roboto-condensed">
            Why The Property Management Doctor?
          </h2>
          <p className="text-xl text-center text-gray-600 mb-16">
            "We Created This After 10+ Management Companies Failed Us as Investors"
          </p>
          
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-2xl font-bold text-red-600 mb-6 font-roboto-condensed">The Ugly Truth:</h3>
              <p className="text-gray-700 mb-6">
                We spent 15 years building our portfolio while cycling through property managers who:
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">❌</span>
                  Charged 40% markups on maintenance (pocketing the difference)
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">❌</span>
                  Let properties deteriorate (destroying value)
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">❌</span>
                  Treated our investments like ATMs (not assets)
                </li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-green-400 to-blue-500 p-8 rounded-xl text-white">
              <h3 className="text-2xl font-bold mb-6 font-roboto-condensed">The Solution:</h3>
              <p className="text-lg">
                We became the property management company we wished existed - run BY investors, FOR investors.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Users size={40} />,
                title: "We Think Like Investors",
                subtitle: "Because We ARE Investors",
                points: ["We own multiple properties ourselves", "We understand ROI, NOI, cap rates", "We make decisions based on YOUR wealth building"]
              },
              {
                icon: <DollarSign size={40} />,
                title: "Complete Financial",
                subtitle: "Transparency",
                points: ["NO hidden fees or markups - ever", "Detailed investor-grade reporting", "Every expense documented"]
              },
              {
                icon: <Target size={40} />,
                title: "Specialist in Foreign &",
                subtitle: "Out-of-State Investors",
                points: ["Navigate US banking complexities", "Handle ITIN and tax requirements", "Your trusted boots on the ground"]
              }
            ].map((item, index) => (
              <div key={index} className="bg-gradient-to-br from-purple-600 to-pink-500 text-white p-6 rounded-xl">
                <div className="text-yellow-400 mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold mb-1">{item.title}</h3>
                <h4 className="text-sm text-purple-200 mb-4">{item.subtitle}</h4>
                <ul className="space-y-2 text-sm">
                  {item.points.map((point, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-yellow-400 mr-2">•</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-purple-600 mb-16 font-roboto-condensed">
            Real Results from Real Investors
          </h2>
          <div className="grid md:grid-cols-2 gap-8 justify-center">
            {[
              {
                quote: "The Property Management Doctor found $8,200 in annual savings I didn't know existed. They caught maintenance markups and tax issues my previous manager ignored for years.",
                author: "Michael K.",
                location: "NYC Investor with 8 Properties"
              },
              {
                quote: "As an Israeli investor, I struggled with US banking and management. Sivan handles everything, from banking to tenant issues. My ROI increased 23% in year one.",
                author: "David S.",
                location: "Tel Aviv, Portfolio of 5 Properties"
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.quote}"</p>
                <div>
                  <p className="font-bold text-gray-800">{testimonial.author}</p>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cost of Waiting */}
      <div className="py-20 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-8 font-roboto-condensed">The Real Cost of Waiting</h2>
          <p className="text-xl mb-12">Every Month You Delay = Money Lost:</p>
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {[
              "Hidden Maintenance Markups: $300-500/month",
              "Poor Tenant Selection: $5,000+ per bad tenant"
            ].map((cost, index) => (
              <div key={index} className="bg-red-500 p-4 rounded-lg flex items-center justify-center">
                <span className="text-2xl mr-2">❌</span>
                <span>{cost}</span>
              </div>
            ))}
          </div>
          <div className="bg-yellow-400 text-black p-6 rounded-xl inline-block">
            <p className="text-2xl font-bold">
              One Bad Property Manager Can Cost You $15,000-25,000 Annually
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div id="schedule-section" className="py-20 bg-gradient-to-br from-purple-600 to-pink-500 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-yellow-400 text-black px-4 py-2 rounded-full inline-block text-sm font-bold mb-6">
            ⚡ LIMITED AVAILABILITY - ONLY 20 SPOTS THIS MONTH - EXPIRES IN {daysLeft} DAYS
          </div>
          <h2 className="text-4xl font-bold mb-8 font-roboto-condensed">Schedule Your Free Analysis Now</h2>
          
          {/* Value Recap */}
          <div className="bg-white text-gray-800 rounded-2xl p-6 mb-8 border-4 border-yellow-400">
            <h3 className="text-2xl font-bold text-red-600 mb-4 font-roboto-condensed">
              🎁 Sign Up This Month & Get Up To $4,000 in Bonuses:
            </h3>
            <div className="grid md:grid-cols-2 gap-3 text-left mb-4">
              <div className="flex items-center">
                <span className="text-green-600 font-bold mr-2">✓</span>
                <span className="text-sm">NO Onboarding Fee ($350 Value)</span>
              </div>
              <div className="flex items-center">
                <span className="text-green-600 font-bold mr-2">✓</span>
                <span className="text-sm">Eviction Protection ($650 Value)</span>
              </div>
              <div className="flex items-center">
                <span className="text-green-600 font-bold mr-2">✓</span>
                <span className="text-sm">NO Lease Renewal Fee ($2,000+ Value)</span>
              </div>
              <div className="flex items-center">
                <span className="text-green-600 font-bold mr-2">✓</span>
                <span className="text-sm">2 Months FREE Management ($600-$1,000+ Value)</span>
              </div>
            </div>
            <div className="bg-gradient-to-r from-red-600 to-orange-600 text-white py-3 px-6 rounded-lg">
              <p className="text-lg font-bold">Total Value: $3,600 - $4,000+ FREE</p>
            </div>
          </div>
          
          <p className="text-xl mb-8">Your Free 30-Minute Analysis Includes:</p>
          <div className="grid md:grid-cols-2 gap-4 mb-12 text-left">
            {[
              "📊 Complete Property P&L Review - Know your true numbers",
              "🔍 Hidden Cost Discovery - Find where money is leaking",
              "📈 Profit Optimization Plan - Specific steps to increase NOI",
              "🎯 Market Comparison Report - See how your costs stack up"
            ].map((item, index) => (
              <div key={index} className="flex items-center bg-purple-700 p-3 rounded-lg">
                {item}
              </div>
            ))}
          </div>
          
          <div className="bg-yellow-400 text-black p-6 rounded-xl mb-8">
            <h3 className="text-xl font-bold mb-2 font-roboto-condensed">BONUS for First 10 Registrants:</h3>
            <p>📚 "The 27 Hidden Fees Your Property Manager Doesn't Want You to Know" ($97 Value)</p>
          </div>

          <button 
            onClick={openCalendar}
            className="bg-yellow-400 text-black px-12 py-6 rounded-lg text-xl font-bold hover:bg-yellow-300 transform hover:scale-105 transition-all mb-4 shadow-2xl"
          >
            <Calendar size={24} className="inline mr-2" />
            BOOK YOUR 30-MINUTE STRATEGY SESSION
          </button>
          <p className="text-yellow-400 font-bold text-lg mb-8">
            ⏰ Only {daysLeft} Days Left to Claim Your $4,000 Bonus!
          </p>

          <div className="text-center">
            <p className="mb-4">Can't find a suitable time? Contact us directly:</p>
            <div className="flex flex-col md:flex-row justify-center items-center space-y-2 md:space-y-0 md:space-x-8">
              <a href="tel:888-850-2737" className="flex items-center text-yellow-400 hover:text-yellow-300">
                <Phone size={20} className="mr-2" />
                Call: 888-850-2737
              </a>
              <a href="mailto:manager@thepropertymanagementdoctor.com" className="flex items-center text-yellow-400 hover:text-yellow-300">
                <Mail size={20} className="mr-2" />
                manager@thepropertymanagementdoctor.com
              </a>
            </div>
            <p className="text-sm mt-4 text-purple-200">We'll respond within 12 hours to accommodate your schedule</p>
          </div>
        </div>
      </div>

      {/* Guarantee Section */}
      <div className="py-16 bg-green-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6 font-roboto-condensed">🔒 Our Iron-Clad Guarantee</h2>
          <p className="text-lg mb-6">
            If we don't find at least 3 ways to save you money or increase your NOI, we'll give you our complete 
            "Property Investor's Profit Maximization Toolkit" (Value $297) absolutely FREE.
          </p>
          <p className="text-xl font-bold">
            No obligation. No high-pressure sales. Just honest analysis from investors who've been in your shoes.
          </p>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-purple-600 mb-16 font-roboto-condensed">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-lg">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50"
                >
                  <span className="font-semibold text-gray-800">{faq.question}</span>
                  {openFaq === index ? <ChevronUp /> : <ChevronDown />}
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-purple-600 mb-16 font-roboto-condensed">
            About Sivan & The Property Management Doctor
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                After 15 years as real estate investors and experiencing the frustration of 10+ inadequate property management companies, we decided to solve the problem ourselves.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                We've since managed over 500 properties, saved investors millions in unnecessary costs, and built a reputation as the only property management company that truly thinks and acts like investors.
              </p>
              <p className="text-purple-600 text-xl font-bold">
                Because we are.
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-600 to-pink-500 p-8 rounded-xl text-white text-center">
              <div className="grid grid-cols-3 gap-6 mb-6">
                <div>
                  <div className="text-3xl font-bold">15</div>
                  <div className="text-sm">Years in Business</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">500+</div>
                  <div className="text-sm">Properties Managed</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">$2.3M+</div>
                  <div className="text-sm">Client Savings</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="py-20 bg-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-8 font-roboto-condensed">Ready to Stop Losing Money?</h2>
          <p className="text-xl mb-8">
            Every day you wait is money lost. Take 30 minutes to discover what your property management SHOULD look like.
          </p>
          <div className="flex flex-col md::flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8 mb-8">
            <a href="tel:888-850-2737" className="flex items-center bg-yellow-400 text-black px-6 py-3 rounded-lg font-bold hover:bg-yellow-300">
              <Phone size={20} className="mr-2" />
              Call Now: 888-850-2737
            </a>
            <a href="mailto:manager@thepropertymanagementdoctor.com" className="flex items-center bg-white text-purple-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-100">
              <Mail size={20} className="mr-2" />
              Email Us
            </a>
          </div>
          <p className="text-sm text-purple-200">
            📍 P.O. BOX 290066 Davie, FL 33329
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-lg font-bold mb-2">© The Property Management Doctor</p>
          <p className="text-gray-400">Property Management by Investors, For Investors</p>
          <div className="mt-4">
            <Link 
              to="/reviews" 
              className="text-gray-500 hover:text-gray-300 text-sm underline transition-colors"
            >
              Leave a Review
            </Link>
          </div>
          <p className="text-sm text-gray-500 mt-4">Your Investment. Protected. Optimized. Maximized.</p>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;