import React, { useState } from 'react';
import CampaignCard from './CampaignCard';
import DonationModal from './DonationModal';

const INITIAL_CAMPAIGNS = [
    {
        id: 1,
        title: "Support Education for Rural Children in South Asia",
        category: "Education",
        raised: 824000,
        goal: 1500000,
        daysLeft: 12,
        donors: 154,
        image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2132&auto=format&fit=crop"
    },
    {
        id: 2,
        title: "Emergency Relief: Help Families Affected by Recent Floods",
        category: "Disaster Relief",
        raised: 2450000,
        goal: 5000000,
        daysLeft: 5,
        donors: 890,
        image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: 3,
        title: "Animal Sanctuary Expansion: Home for Rescued Wildlife",
        category: "Animals",
        raised: 1210000,
        goal: 2000000,
        daysLeft: 20,
        donors: 312,
        image: "https://images.unsplash.com/photo-1535083783855-76ae62517039?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: 4,
        title: "Community Kitchen: Providing Warm Meals to Homeless",
        category: "Community",
        raised: 420000,
        goal: 1000000,
        daysLeft: 8,
        donors: 98,
        image: "https://images.unsplash.com/photo-1591189863430-ab87e120f312?q=80&w=2070&auto=format&fit=crop"
    }
];

const CampaignGrid = () => {
    const [selectedCampaign, setSelectedCampaign] = useState(null);

    return (
        <section className="py-24 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <h2 className="text-4xl font-black text-slate-900 mb-4">Urgent Fundraising <span className="text-primary-600">Campaigns</span></h2>
                        <p className="text-slate-600 text-lg max-w-2xl font-medium">Browse through active campaigns and make an impact today. Every contribution small or large brings us closer to the goal.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="text-primary-600 font-bold hover:underline">View All Campaigns</button>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {INITIAL_CAMPAIGNS.map(campaign => (
                        <CampaignCard
                            key={campaign.id}
                            campaign={campaign}
                            onDonate={setSelectedCampaign}
                        />
                    ))}
                </div>
            </div>

            {selectedCampaign && (
                <DonationModal
                    campaign={selectedCampaign}
                    onClose={() => setSelectedCampaign(null)}
                />
            )}
        </section>
    );
};

export default CampaignGrid;
