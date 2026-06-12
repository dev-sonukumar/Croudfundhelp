import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CampaignDetails from './pages/CampaignDetails';
import DonationPage from './pages/DonationPage';
import PaymentPage from './pages/PaymentPage';
import AdminPanel from './pages/AdminPanel';
import Analytics from './pages/Analytics';

// Initial pre-populated campaigns with rich updates, comments, and statuses
const INITIAL_CAMPAIGNS = [
    {
        id: 1,
        title: "Support Education for Rural Children in South Asia",
        category: "Education",
        raised: 824000,
        goal: 1500000,
        daysLeft: 12,
        donors: 154,
        image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop",
        story: "In rural South Asian villages, schools are sparse and lack basic learning materials. Children often have to travel miles on foot or miss school altogether. HopeFund is partnering with rural education centers to build 5 new primary libraries and distribute 1,200 education kits including books, stationery, and laptops.\n\nEvery contribution helps build a brighter future for these kids.",
        status: "active",
        creatorId: "creator@hopefund.org",
        isFeatured: true,
        updates: [
            { date: "05 Jun 2026", title: "Site Assessment Completed", content: "Our team visited 3 villages in Odisha and Bihar to finalize the library sites. Construction materials are being procured." },
            { date: "28 May 2026", title: "Partnering with Local NGOs", content: "We have signed formal MoUs with local volunteers to ensure daily maintenance of the reading rooms." }
        ],
        comments: [
            { author: "Sonia G.", text: "Supporting this great cause! Children are the future.", date: "1 day ago" },
            { author: "Rajesh Kumar", text: "Proud to contribute. Let's make education accessible to all.", date: "3 days ago" }
        ]
    },
    {
        id: 2,
        title: "Emergency Relief: Help Families Affected by Recent Floods",
        category: "Disaster Relief",
        raised: 2450000,
        goal: 5000000,
        daysLeft: 5,
        donors: 890,
        image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=1200&auto=format&fit=crop",
        story: "Monsoon floods have submerged entire villages, leaving over 10,000 families without shelter, clean drinking water, or food. This fundraiser focuses on delivering immediate relief packages containing ration kits, medical supplies, dry clothes, and water purification tablets.\n\nTime is critical. Please donate generously.",
        status: "active",
        creatorId: "creator@hopefund.org",
        isFeatured: false,
        updates: [
            { date: "07 Jun 2026", title: "1st Batch of Rations Shipped", content: "400 ration kits successfully distributed to flood affected pockets. Cooking operations started at the base camp." }
        ],
        comments: [
            { author: "Amit Verma", text: "Prayers for the families affected. Hope this helps.", date: "2 hours ago" },
            { author: "Anonymous", text: "Keep up the excellent work on the ground.", date: "1 day ago" }
        ]
    },
    {
        id: 3,
        title: "Animal Sanctuary Expansion: Home for Rescued Wildlife",
        category: "Animals",
        raised: 1210000,
        goal: 2000000,
        daysLeft: 20,
        donors: 312,
        image: "https://images.unsplash.com/photo-1535083783855-76ae62517039?q=80&w=1200&auto=format&fit=crop",
        story: "Our animal sanctuary is currently home to over 150 rescued birds, leopards, and reptiles. Due to recent acquisitions, our space is fully packed. We are raising funds to purchase adjacent land, construct modern veterinarian cubicles, and install security fences.\n\nHelp us create a safe haven for distressed wildlife.",
        status: "active",
        creatorId: "creator@hopefund.org",
        isFeatured: false,
        updates: [],
        comments: [
            { author: "Neela M.", text: "Glad to help the innocent souls.", date: "4 days ago" }
        ]
    },
    {
        id: 4,
        title: "Community Kitchen: Providing Warm Meals to Homeless",
        category: "Community",
        raised: 420000,
        goal: 1000000,
        daysLeft: 8,
        donors: 98,
        image: "https://images.unsplash.com/photo-1591189863430-ab87e120f312?q=80&w=1200&auto=format&fit=crop",
        story: "Our community kitchen cooks and serves healthy, hot meals to the homeless and daily wage laborers every single day. Due to inflation and food price hikes, our operational cost has doubled. We need support to secure monthly grains, vegetables, and kitchen gas supplies.\n\nNo one should go to sleep hungry.",
        status: "active",
        creatorId: "ngo_kitchen@hopefund.org",
        isFeatured: false,
        updates: [
            { date: "01 Jun 2026", title: "New Kitchen Equipment Installed", content: "With partial funds, we installed an automated vegetable cutter to speed up lunch prep." }
        ],
        comments: []
    },
    {
        id: 5,
        title: "Pending Approval: Medical Fund for Leukemia Therapy",
        category: "Medical",
        raised: 0,
        goal: 800000,
        daysLeft: 30,
        donors: 0,
        image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200&auto=format&fit=crop",
        story: "Our 8-year-old child has been diagnosed with Leukemia. The doctors recommended immediate chemotherapy cycles. We have exhausted our savings on prior tests and need urgent help to fund the treatment cycles.\n\nPlease support us in this hour of need.",
        status: "pending", // Starts pending so the admin approval flow can be evaluated!
        creatorId: "creator@hopefund.org",
        isFeatured: false,
        updates: [],
        comments: []
    }
];

// Initial donations ledger
const INITIAL_DONATIONS = [
    {
        id: 1,
        campaignId: 1,
        amount: 5000,
        donorName: "Rahul Sen (Backer)",
        donorEmail: "backer@hopefund.org",
        message: "Keep educating the world!",
        txnId: "PAY_HUND_MARK_9W8V3A",
        date: "04 Jun 2026",
        paymentMethod: "upi"
    },
    {
        id: 2,
        campaignId: 2,
        amount: 12000,
        donorName: "Rahul Sen (Backer)",
        donorEmail: "backer@hopefund.org",
        message: "Stay safe, hope this helps support the relief work.",
        txnId: "PAY_HUND_MARK_2K9L3J",
        date: "05 Jun 2026",
        paymentMethod: "card"
    },
    {
        id: 3,
        campaignId: 3,
        amount: 8000,
        donorName: "Anoop Mathew",
        donorEmail: "anoop@gmail.com",
        message: "For the animals!",
        txnId: "PAY_HUND_MARK_7M9L3N",
        date: "01 Jun 2026",
        paymentMethod: "netbanking"
    }
];

// Helper to parse the current browser pathname into router state
const parseUrlRoute = () => {
    const path = window.location.pathname;
    const search = window.location.search;
    const params = {};
    
    if (search) {
        const searchParams = new URLSearchParams(search);
        for (const [key, value] of searchParams.entries()) {
            // Unpack complex parameters (like nested objects in receiptData) if needed
            if (key === 'receiptData') {
                try {
                    params[key] = JSON.parse(decodeURIComponent(value));
                } catch (e) {
                    params[key] = value;
                }
            } else {
                params[key] = value === 'true' ? true : value === 'false' ? false : value;
            }
        }
    }

    if (path === '/login') return { page: 'login', params };
    if (path === '/register') return { page: 'register', params };
    if (path === '/dashboard') return { page: 'dashboard', params };
    if (path === '/admin') return { page: 'admin', params };
    if (path === '/analytics') return { page: 'analytics', params };
    
    if (path.startsWith('/campaign/')) {
        const id = path.split('/')[2];
        return { page: 'campaign', params: { ...params, id: parseInt(id) || id } };
    }
    if (path.startsWith('/donate/')) {
        const id = path.split('/')[2];
        return { page: 'donate', params: { ...params, id: parseInt(id) || id } };
    }
    if (path.startsWith('/payment/')) {
        const id = path.split('/')[2];
        return { page: 'payment', params: { ...params, id: parseInt(id) || id } };
    }
    
    return { page: 'home', params };
};

function App() {
    // Session state
    const [currentUser, setCurrentUser] = useState(() => {
        return {
            name: "Rahul Sen (Backer)",
            email: "backer@hopefund.org",
            role: "backer",
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop"
        };
    });

    // Client-side router states initialized from initial URL
    const initialRoute = parseUrlRoute();
    const [page, setPage] = useState(initialRoute.page);
    const [pageParams, setPageParams] = useState(initialRoute.params);

    // Global Collections
    const [campaigns, setCampaigns] = useState(INITIAL_CAMPAIGNS);
    const [donations, setDonations] = useState(INITIAL_DONATIONS);

    // Sync state with popstate event (back/forward browser buttons)
    useEffect(() => {
        const handlePopState = () => {
            const route = parseUrlRoute();
            setPage(route.page);
            setPageParams(route.params);
        };

        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, []);

    // Navigate helper to update browser history and React state
    const navigateTo = (targetPage, params = {}) => {
        let path = '/';
        if (targetPage === 'login') path = '/login';
        else if (targetPage === 'register') path = '/register';
        else if (targetPage === 'dashboard') path = '/dashboard';
        else if (targetPage === 'admin') path = '/admin';
        else if (targetPage === 'analytics') path = '/analytics';
        else if (targetPage === 'campaign') path = `/campaign/${params.id}`;
        else if (targetPage === 'donate') path = `/donate/${params.id}`;
        else if (targetPage === 'payment') path = `/payment/${params.id}`;

        // Serialize params (excluding id which is in path) to query string
        const queryParts = [];
        Object.keys(params).forEach(k => {
            if (k !== 'id') {
                const val = typeof params[k] === 'object' ? JSON.stringify(params[k]) : params[k];
                queryParts.push(`${k}=${encodeURIComponent(val)}`);
            }
        });
        if (queryParts.length > 0) {
            path += `?${queryParts.join('&')}`;
        }

        window.history.pushState(null, '', path);
        setPage(targetPage);
        setPageParams(params);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };


    // User triggers
    const handleLogin = (user) => {
        setCurrentUser(user);
        if (user.role === 'admin') navigateTo('admin');
        else navigateTo('dashboard');
    };

    const handleRegister = (user) => {
        setCurrentUser(user);
        navigateTo('dashboard');
    };

    const handleLogout = () => {
        setCurrentUser(null);
        navigateTo('home');
    };

    // Campaign CRUD actions
    const handleCreateCampaign = (newCampaign) => {
        const nextId = campaigns.reduce((max, c) => Math.max(max, c.id), 0) + 1;
        setCampaigns([...campaigns, { ...newCampaign, id: nextId }]);
    };

    const handleAddUpdate = (campaignId, updateObj) => {
        setCampaigns(campaigns.map(c => {
            if (c.id === campaignId) {
                return {
                    ...c,
                    updates: [updateObj, ...(c.updates || [])]
                };
            }
            return c;
        }));
    };

    const handleAddComment = (campaignId, commentObj) => {
        setCampaigns(campaigns.map(c => {
            if (c.id === campaignId) {
                return {
                    ...c,
                    comments: [commentObj, ...(c.comments || [])]
                };
            }
            return c;
        }));
    };

    // Admin Operations
    const handleApproveCampaign = (campaignId) => {
        setCampaigns(campaigns.map(c => {
            if (c.id === campaignId) {
                return { ...c, status: 'active' };
            }
            return c;
        }));
    };

    const handleRejectCampaign = (campaignId) => {
        setCampaigns(campaigns.filter(c => c.id !== campaignId));
    };

    const handleToggleFeatureCampaign = (campaignId) => {
        setCampaigns(campaigns.map(c => {
            if (c.id === campaignId) {
                return { ...c, isFeatured: !c.isFeatured };
            }
            return c;
        }));
    };

    // Donation transaction handler
    const handleAddDonation = (donationRecord) => {
        const nextId = donations.reduce((max, d) => Math.max(max, d.id), 0) + 1;
        
        // Add donation
        const completeRecord = {
            ...donationRecord,
            id: nextId,
            donorEmail: donationRecord.donorEmail || currentUser?.email || 'anonymous@hopefund.org'
        };
        setDonations([completeRecord, ...donations]);

        // Increment campaign metrics
        setCampaigns(campaigns.map(c => {
            if (c.id === donationRecord.campaignId) {
                return {
                    ...c,
                    raised: c.raised + donationRecord.amount,
                    donors: c.donors + 1
                };
            }
            return c;
        }));
    };

    // Render navigation-aware views
    const renderPage = () => {
        switch (page) {
            case 'home':
                return <Home campaigns={campaigns} navigateTo={navigateTo} />;
            case 'login':
                return <Login onLogin={handleLogin} navigateTo={navigateTo} />;
            case 'register':
                return <Register onRegister={handleRegister} navigateTo={navigateTo} />;
            case 'dashboard':
                return (
                    <Dashboard
                        currentUser={currentUser}
                        campaigns={campaigns}
                        donations={donations}
                        onCreateCampaign={handleCreateCampaign}
                        onAddUpdate={handleAddUpdate}
                        navigateTo={navigateTo}
                    />
                );
            case 'campaign':
                return (
                    <CampaignDetails
                        campaignId={pageParams.id}
                        campaigns={campaigns}
                        donations={donations}
                        onAddComment={handleAddComment}
                        navigateTo={navigateTo}
                    />
                );
            case 'donate':
                return (
                    <DonationPage
                        campaignId={pageParams.id}
                        campaigns={campaigns}
                        currentUser={currentUser}
                        navigateTo={navigateTo}
                    />
                );
            case 'payment':
                return (
                    <PaymentPage
                        navigateParams={pageParams}
                        campaigns={campaigns}
                        onAddDonation={handleAddDonation}
                        navigateTo={navigateTo}
                    />
                );
            case 'admin':
                return (
                    <AdminPanel
                        campaigns={campaigns}
                        donations={donations}
                        onApproveCampaign={handleApproveCampaign}
                        onRejectCampaign={handleRejectCampaign}
                        onToggleFeatureCampaign={handleToggleFeatureCampaign}
                        navigateTo={navigateTo}
                    />
                );
            case 'analytics':
                return <Analytics campaigns={campaigns} donations={donations} navigateTo={navigateTo} />;
            default:
                return <Home campaigns={campaigns} navigateTo={navigateTo} />;
        }
    };

    // Shell configuration: Skip Navbar/Footer on Auth screens to match premium workflows
    const showHeaderFooter = page !== 'login' && page !== 'register';

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col justify-between">
            <div>
                {showHeaderFooter && (
                    <Navbar
                        currentUser={currentUser}
                        onLogout={handleLogout}
                        navigateTo={navigateTo}
                    />
                )}
                <main className="flex-1">
                    {renderPage()}
                </main>
            </div>
            {showHeaderFooter && <Footer navigateTo={navigateTo} />}
        </div>
    );
}

export default App;
