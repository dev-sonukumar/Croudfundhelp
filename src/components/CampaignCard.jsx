import React from 'react';
import { Clock, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const CampaignCard = ({ campaign, onDonate }) => {
    const percentage = Math.min(Math.round((campaign.raised / campaign.goal) * 100), 100);

    return (
        <motion.div
            whileHover={{ y: -8 }}
            className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 group"
        >
            <div className="relative h-56 overflow-hidden">
                <img
                    src={campaign.image}
                    alt={campaign.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-900 border border-slate-200">
                    {campaign.category}
                </div>
            </div>

            <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2 min-h-[3.5rem] group-hover:text-primary-600 transition-colors">
                    {campaign.title}
                </h3>

                <div className="space-y-4 mb-6">
                    <div className="flex justify-between items-end">
                        <div>
                            <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Raised</p>
                            <p className="text-xl font-black text-slate-900">₹{campaign.raised.toLocaleString()}</p>
                        </div>
                        <p className="text-sm font-bold text-primary-600">{percentage}%</p>
                    </div>

                    <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${percentage}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="h-full bg-primary-600 rounded-full"
                        ></motion.div>
                    </div>

                    <div className="flex items-center justify-between text-sm font-medium text-slate-500">
                        <div className="flex items-center gap-1.5">
                            <Clock size={16} className="text-slate-400" />
                            <span>{campaign.daysLeft} days left</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Users size={16} className="text-slate-400" />
                            <span>{campaign.donors} donors</span>
                        </div>
                    </div>
                </div>

                <button
                    onClick={() => onDonate(campaign)}
                    className="w-full bg-slate-900 text-white font-bold py-3.5 rounded-xl hover:bg-slate-800 transition-all active:scale-[0.98]"
                >
                    Donate Now
                </button>
            </div>
        </motion.div>
    );
};

export default CampaignCard;
