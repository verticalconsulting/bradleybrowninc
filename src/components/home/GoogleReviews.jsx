import React from "react";
import { ExternalLink } from "lucide-react";

export default function GoogleReviews() {
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-[#1E2D3D] mb-2">
            Client Reviews
          </h2>
          <p className="text-gray-600">
            See what our clients say about working with Bradley Brown Inc.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Google Business Profile Embed Widget */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
            <div
              className="w-full"
              style={{ minHeight: "500px" }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3448.9485947852887!2d-90.18469902345024!3d32.30170397126285!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x862a8d0d4f0f0f0f%3A0x0!2sBradley%20Brown%20Inc!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="500"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="p-4 border-t border-gray-200 bg-gray-50">
              <a
                href="https://www.google.com/maps/place/Bradley+Brown+Inc/@32.3017,-90.1847,15z"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-sky-400 hover:bg-sky-500 text-white py-2.5 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors text-sm"
              >
                <ExternalLink className="w-4 h-4" />
                Read More Reviews on Google
              </a>
            </div>
          </div>

          {/* Trust Stats & CTA */}
          <div className="space-y-6 lg:ml-4">
            <div>
              <h3 className="text-lg font-semibold text-[#1E2D3D] mb-3">
                Why Clients Trust Us
              </h3>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-sky-400 flex-shrink-0 mt-2" />
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">
                      30+ Years of Experience
                    </p>
                    <p className="text-sm text-gray-600">
                      Building premium homes in Central Mississippi since 1995
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-sky-400 flex-shrink-0 mt-2" />
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">
                      Licensed & Insured
                    </p>
                    <p className="text-sm text-gray-600">
                      Fully licensed Mississippi General Contractor with comprehensive coverage
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-sky-400 flex-shrink-0 mt-2" />
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">
                      Quality Guarantee
                    </p>
                    <p className="text-sm text-gray-600">
                      Every project backed by our commitment to excellence and craftsmanship
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-sky-400 flex-shrink-0 mt-2" />
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">
                      Industry Memberships
                    </p>
                    <p className="text-sm text-gray-600">
                      Active member of NAHB and MS Home Builders Association
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}