
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ThumbsUp, Meh, ThumbsDown } from 'lucide-react';

export default function Reviews() {
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState(null);
  const [feedbackForm, setFeedbackForm] = useState({
    name: '',
    email: '',
    experience: '',
    rating: 'not-bad'
  });

  const handleRatingClick = (rating) => {
    if (rating === 'good') {
      setModalType('good');
    } else {
      setModalType('feedback');
      setFeedbackForm(prev => ({ ...prev, rating }));
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalType(null);
    setFeedbackForm({
      name: '',
      email: '',
      experience: '',
      rating: 'not-bad'
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFeedbackForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitFeedback = (e) => {
    e.preventDefault();
    console.log('Feedback submitted:', feedbackForm);
    alert('תודה על המשוב שלך! נחזור אליך בהקדם.');
    closeModal();
  };

  const openGoogleReview = () => {
    window.open('https://g.page/r/CRLh_cnw4jfLEAE/review', '_blank');
  };

  const openFacebookReview = () => {
    window.open('https://www.facebook.com/profile.php?id=61575288891761&sk=reviews', '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Modal Overlay */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 relative shadow-2xl">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={24} />
            </button>
            
            {modalType === 'good' ? (
              // Good Rating Modal - External Review Links
              <div className="text-center">
                <div className="mb-6">
                  <ThumbsUp size={64} className="text-green-500 mx-auto mb-4" />
                </div>
                
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  Thank you! We need your help.
                </h2>
                
                <p className="text-gray-600 mb-8 text-lg">
                  Would you share your experience on one of these sites?
                </p>
                
                <div className="space-y-4 mb-6">
                  <button
                    onClick={openGoogleReview}
                    className="w-full bg-white border-2 border-green-400 text-gray-800 py-4 px-6 rounded-lg font-bold text-lg hover:bg-green-50 transition-all transform hover:scale-105 flex items-center justify-center"
                  >
                    <span className="text-blue-500 font-bold text-2xl mr-2">G</span>
                    <span className="text-red-500 font-bold text-2xl mr-2">o</span>
                    <span className="text-yellow-500 font-bold text-2xl mr-2">o</span>
                    <span className="text-blue-500 font-bold text-2xl mr-2">g</span>
                    <span className="text-green-500 font-bold text-2xl mr-2">l</span>
                    <span className="text-red-500 font-bold text-2xl">e</span>
                  </button>
                  
                  <button
                    onClick={openFacebookReview}
                    className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    Facebook
                  </button>
                </div>
                
                <p className="text-sm text-gray-500">
                  If you have concerns you wish to address in private, please{' '}
                  <button className="text-red-500 underline" onClick={closeModal}>
                    Contact Us
                  </button>
                </p>
              </div>
            ) : (
              // Feedback Form Modal
              <div>
                <div className="text-center mb-6">
                  {feedbackForm.rating === 'not-bad' ? (
                    <Meh size={64} className="text-yellow-500 mx-auto mb-4" />
                  ) : (
                    <ThumbsDown size={64} className="text-red-500 mx-auto mb-4" />
                  )}
                  <h2 className="text-2xl font-bold text-gray-800 mb-2 font-roboto-condensed">
                    We'd Love Your Feedback
                  </h2>
                  <p className="text-gray-600">
                    Help us improve our service by sharing your experience
                  </p>
                </div>
                
                <form onSubmit={handleSubmitFeedback} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={feedbackForm.name}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={feedbackForm.email}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Tell us about your experience
                    </label>
                    <textarea
                      name="experience"
                      value={feedbackForm.experience}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="Please share details about your experience..."
                      required
                    />
                  </div>
                  
                  <div className="space-y-3">
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 px-6 rounded-lg font-bold hover:from-purple-700 hover:to-pink-600 transition-all transform hover:scale-105"
                    >
                      Submit Feedback
                    </button>
                    
                    <button
                      type="button"
                      onClick={closeModal}
                      className="w-full bg-gray-100 text-gray-600 py-3 px-6 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="bg-gradient-to-br from-purple-600 via-purple-700 to-pink-500 text-white py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          {/* Logo instead of title */}
          <div className="mb-6 md:mb-8">
            <img 
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68c82d8a2248954ab335ceec/42c9afc63_tpmd_white-removebg-preview.png" 
              alt="The Property Management Doctor"
              className="h-24 md:h-32 w-auto mx-auto"
              style={{ filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.3))' }}
            />
          </div>
          
          <h2 className="text-xl md:text-2xl mb-8 md:mb-12 font-roboto-condensed">
            How was your experience with us?
          </h2>
          
          <p className="text-base md:text-lg mb-12 md:mb-16 text-purple-100">
            Please take a moment to rate your experience. Your feedback helps us improve and helps other property investors find quality service.
          </p>
          
          {/* Rating Buttons */}
          <div className="flex flex-col md:flex-row justify-center items-center space-y-6 md:space-y-0 md:space-x-12">
            {/* Good Rating */}
            <div className="text-center">
              <button
                onClick={() => handleRatingClick('good')}
                className="w-32 h-32 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center transition-all transform hover:scale-110 shadow-lg mb-4"
              >
                <div className="text-white">
                  <div className="text-6xl mb-2">😊</div>
                </div>
              </button>
              <p className="text-xl font-semibold">Good</p>
            </div>
            
            {/* Not Bad Rating */}
            <div className="text-center">
              <button
                onClick={() => handleRatingClick('not-bad')}
                className="w-32 h-32 bg-yellow-500 hover:bg-yellow-400 rounded-full flex items-center justify-center transition-all transform hover:scale-110 shadow-lg mb-4"
              >
                <div className="text-white">
                  <div className="text-6xl mb-2">😐</div>
                </div>
              </button>
              <p className="text-xl font-semibold">Not Bad</p>
            </div>
            
            {/* Bad Rating */}
            <div className="text-center">
              <button
                onClick={() => handleRatingClick('bad')}
                className="w-32 h-32 bg-red-500 hover:bg-red-400 rounded-full flex items-center justify-center transition-all transform hover:scale-110 shadow-lg mb-4"
              >
                <div className="text-white">
                  <div className="text-6xl mb-2">😞</div>
                </div>
              </button>
              <p className="text-xl font-semibold">Bad</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Additional Info Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold text-purple-600 mb-6 font-roboto-condensed">
            Your Feedback Matters
          </h3>
          <p className="text-gray-700 text-lg leading-relaxed">
            At The Property Management Doctor, we're committed to providing exceptional service to real estate investors. 
            Your honest feedback helps us continue improving and ensures we maintain the highest standards of property management.
          </p>
        </div>
      </div>
      
      {/* Contact Section */}
      <div className="py-16 bg-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-6 font-roboto-condensed">Need to Reach Us Directly?</h3>
          <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8">
            <a href="tel:888-850-2737" className="flex items-center text-yellow-400 hover:text-yellow-300 text-lg">
              📞 Call: 888-850-2737
            </a>
            <a href="mailto:manager@thepropertymanagementdoctor.com" className="flex items-center text-yellow-400 hover:text-yellow-300 text-lg">
              ✉️ manager@thepropertymanagementdoctor.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
