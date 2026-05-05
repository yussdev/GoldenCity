import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { FiArrowRight, FiUser, FiClock, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { FaWallet, FaStore, FaMoneyBillWave, FaExchangeAlt, FaChartLine, FaLock, FaUserCog, FaCoins } from 'react-icons/fa';
import { SiEthereum } from 'react-icons/si';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=2000&q=80';

const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.15,
    },
  },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

function Home() {
  const [openSections, setOpenSections] = useState({});
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const heroOverlayOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);
  const heroContentY = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);
  const heroContentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const featuredProperties = [
    {
      id: 1,
      title: 'Luxury Downtown Apartment',
      price: { usd: 850000, eth: 425 },
      location: 'Miami, FL',
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
      roi: '7.2% Annual',
      metrics: { totalInvestors: 142, funded: '89%', minInvestment: '$10' },
      status: 'Active Investment'
    },
    {
      id: 2,
      title: 'Modern Tech District Complex',
      price: { usd: 1200000, eth: 600 },
      location: 'Austin, TX',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      roi: '6.8% Annual',
      metrics: { totalInvestors: 203, funded: '95%', minInvestment: '$10' },
      status: 'Almost Funded'
    },
    {
      id: 3,
      title: 'Waterfront Commercial Space',
      price: { usd: 2100000, eth: 1050 },
      location: 'Seattle, WA',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
      roi: '7.5% Annual',
      metrics: { totalInvestors: 89, funded: '45%', minInvestment: '$10' },
      status: 'New Listing'
    }
  ];

  const advantages = [
    {
      icon: FaChartLine,
      title: 'Profitability',
      description: 'Target average annual returns of 7% through strategic property investments and efficient management.'
    },
    {
      icon: FaExchangeAlt,
      title: 'Liquidity',
      description: 'Trade your property NFTs anytime on our marketplace, providing unprecedented real estate liquidity.'
    },
    {
      icon: FaLock,
      title: 'No Hidden Fees',
      description: 'Transparent pricing with no entry, exit, or capital gains fees. What you see is what you get.'
    },
    {
      icon: FaUserCog,
      title: 'Hassle-Free Management',
      description: 'GoldenCity handles all property management aspects, from maintenance to tenant relations.'
    }
  ];

  const investmentSteps = [
    {
      icon: FaWallet,
      title: 'Connect Wallet',
      description: 'Connect your cryptocurrency wallet to GoldenCity to start investing.'
    },
    {
      icon: FaStore,
      title: 'Choose Property',
      description: 'Browse our marketplace and select properties that match your investment goals.'
    },
    {
      icon: FaMoneyBillWave,
      title: 'Receive Returns',
      description: 'Collect monthly rental returns directly to your connected wallet.'
    },
    {
      icon: FaExchangeAlt,
      title: 'Flexible Exit',
      description: 'Sell your property NFTs whenever you want through our marketplace.'
    }
  ];

  const howItWorks = [
    {
      icon: FaCoins,
      title: 'Tokenization',
      description: 'Properties are divided into $10 NFT tokens, making real estate investment accessible to everyone.'
    },
    {
      icon: SiEthereum,
      title: 'Purchase NFTs',
      description: 'Buy property NFTs using cryptocurrency, becoming a fractional owner of the property.'
    },
    {
      icon: FaMoneyBillWave,
      title: 'Monthly Returns',
      description: 'Receive your share of rental income directly to your wallet each month.'
    },
    {
      icon: FaExchangeAlt,
      title: 'Flexible Trading',
      description: 'Hold for passive income or sell your NFTs on our marketplace at any time.'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Posts' },
    { id: 'crypto', name: 'Cryptocurrency' },
    { id: 'investment', name: 'Investment' },
    { id: 'property', name: 'Property' },
    { id: 'technology', name: 'Technology' },
    { id: 'market', name: 'Market Analysis' }
  ];

  const blogPosts = [
    {
      id: 1,
      title: 'The Future of Real Estate: Cryptocurrency Payments and Blockchain Technology',
      slug: 'future-real-estate-crypto-payments',
      excerpt: 'Explore how cryptocurrency and blockchain are revolutionizing property transactions and investment opportunities.',
      image: 'https://images.unsplash.com/photo-1516245834210-c4c142787335?w=800&q=80',
      category: 'crypto',
      author: 'Sarah Johnson',
      date: '2024-03-15',
      readTime: '5 min read'
    },
    {
      id: 2,
      title: 'Understanding Tokenized Real Estate Investment',
      slug: 'understanding-tokenized-real-estate',
      excerpt: "A comprehensive guide to property tokenization and how it's making real estate investment more accessible.",
      image: 'https://images.unsplash.com/photo-1460472178825-e5240623afd5?w=800&q=80',
      category: 'investment',
      author: 'Michael Chen',
      date: '2024-03-12',
      readTime: '7 min read'
    },
    {
      id: 3,
      title: 'Smart Contracts in Real Estate Transactions',
      slug: 'smart-contracts-real-estate',
      excerpt: 'How smart contracts are streamlining property transactions and reducing costs.',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
      category: 'technology',
      author: 'David Rodriguez',
      date: '2024-03-10',
      readTime: '6 min read'
    }
  ];

  const faqSections = [
    {
      title: 'General Information',
      questions: [
        {
          question: "What is GoldenCity?",
          answer: "GoldenCity is an innovative investment project dedicated to real estate. We allow clients to invest as little as $10 in investment properties, with the aim of building up regular income and/or savings."
        },
        {
          question: "I want to buy NFTs, what payment methods are accepted?",
          answer: "You can use various payment methods such as Metamask, Phantom wallet, OKX wallet, Trust wallet, etc."
        },
        {
          question: "What is the marketplace, or secondary market?",
          answer: "The GoldenCity Marketplace is our platform that allows GoldenCity community members to buy and sell NFTs among themselves.  It is the equivalent of a secondary market where investors can buy and sell NFTs among themselves. We may also cooperate with other marketplaces to allow anyone to choose their preferred marketplace."
        },
        {
          question: "I sell or buy NFTs during the month. Who receives the rental income for the current month?",
          answer: "The rental income is paid to the investor who owns the NFTs on the day the royalties are paid."
        },
        {
          question: "Are transactions on the platform secure?",
          answer: "GoldenCity uses the most advanced technical means to ensure the confidentiality and security of transactions on the platform. "
        }
      ]
    }
  ];

  const toggleSection = (sectionTitle, questionIndex) => {
    setOpenSections(prev => ({
      ...prev,
      [`${sectionTitle}-${questionIndex}`]: !prev[`${sectionTitle}-${questionIndex}`]
    }));
  };

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative isolate overflow-hidden min-h-[560px] h-[80vh] md:h-[88vh] flex items-center justify-center"
      >
        {/* Parallax + Ken Burns background */}
        <motion.div
          className="absolute inset-0 -z-20"
          style={{ y: heroParallaxY }}
          aria-hidden="true"
        >
          <div className="absolute inset-0 animate-kenburns will-change-transform">
            <img
              src={HERO_IMAGE}
              alt=""
              className="w-full h-full object-cover"
              loading="eager"
              decoding="async"
            />
          </div>
        </motion.div>

        {/* Animated gradient + dim overlay */}
        <motion.div
          className="absolute inset-0 -z-10 hero-gradient"
          style={{ opacity: heroOverlayOpacity }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 -z-10 bg-black/30 dark:bg-black/55" aria-hidden="true" />

        {/* Floating accent blobs (decorative) */}
        <div className="pointer-events-none absolute -top-24 -left-16 h-72 w-72 rounded-full bg-primary-500/30 blur-3xl animate-float" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-amber-300/25 dark:bg-violet-500/25 blur-3xl animate-float"
          style={{ animationDelay: '2s' }}
          aria-hidden="true"
        />

        <motion.div
          className="relative container text-center text-white"
          variants={heroContainerVariants}
          initial="hidden"
          animate="visible"
          style={{ y: heroContentY, opacity: heroContentOpacity }}
        >
          <motion.span
            variants={heroItemVariants}
            className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur px-4 py-1.5 text-xs sm:text-sm font-medium tracking-wide uppercase"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary-400 animate-pulse" />
            Tokenized Real Estate, Powered by Web3
          </motion.span>

          <motion.h1
            variants={heroItemVariants}
            className="mt-6 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight max-w-4xl mx-auto drop-shadow"
          >
            Invest and Trade in Real Estate with{' '}
            <span className="bg-gradient-to-r from-primary-300 via-primary-100 to-amber-200 bg-clip-text text-transparent">
              Cryptocurrency
            </span>
          </motion.h1>

          <motion.p
            variants={heroItemVariants}
            className="mt-5 text-base sm:text-lg md:text-xl max-w-2xl mx-auto text-white/90"
          >
            Own fractional shares of premium properties through NFTs. Start investing with as little as $10.
          </motion.p>

          <motion.div
            variants={heroItemVariants}
            className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center"
          >
            <Link
              to="/properties"
              className="btn justify-center text-base px-6 py-3 shadow-lg shadow-primary-900/30 hover:-translate-y-0.5 transition-transform"
            >
              Browse Properties
              <FiArrowRight className="ml-2" />
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center px-6 py-3 text-base font-medium rounded-md text-white border border-white/40 bg-white/10 backdrop-blur hover:bg-white/20 transition-colors"
            >
              How it works
            </a>
          </motion.div>

          <motion.div
            variants={heroItemVariants}
            className="mt-10 grid grid-cols-3 gap-4 sm:gap-8 max-w-xl mx-auto text-left sm:text-center"
          >
            {[
              { value: '7%', label: 'Avg. annual ROI' },
              { value: '$10', label: 'Min. investment' },
              { value: '10k+', label: 'Investors' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-lg bg-white/5 backdrop-blur border border-white/15 px-3 py-3 sm:py-4">
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-[11px] sm:text-xs uppercase tracking-wide text-white/70 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/80"
          aria-hidden="true"
          animate={{ y: [0, 8, 0], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FiChevronDown size={26} />
        </motion.div>
      </section>

      {/* Investment Steps */}
      <section className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-secondary-900 dark:text-white">Start Investing in Minutes</h2>
          <p className="text-secondary-600 dark:text-secondary-300">Your journey to crypto-powered real estate investment</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {investmentSteps.map((step, index) => (
            <motion.div
              key={index}
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.15 }}
            >
              <div className="bg-white dark:bg-secondary-800 p-6 rounded-lg shadow-md dark:shadow-black/30 text-center h-full border border-transparent dark:border-secondary-700/60">
                <div className="bg-primary-50 dark:bg-primary-900/40 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <step.icon className="text-2xl text-primary-600 dark:text-primary-300" />
                </div>
                <div className="text-primary-600 dark:text-primary-300 text-2xl font-bold mb-4">Step {index + 1}</div>
                <h3 className="text-xl font-semibold mb-2 text-secondary-900 dark:text-white">{step.title}</h3>
                <p className="text-secondary-600 dark:text-secondary-300">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-secondary-900 dark:bg-secondary-950 text-white py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How GoldenCity Works</h2>
            <p className="text-secondary-300">Understanding our tokenized real estate platform</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {howItWorks.map((item, index) => (
              <motion.div
                key={index}
                className="bg-secondary-800 dark:bg-secondary-900 p-6 rounded-lg border border-secondary-700/60"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.15 }}
              >
                <div className="bg-primary-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="text-2xl text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-center">{item.title}</h3>
                <p className="text-secondary-300 text-center">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-secondary-900 dark:text-white">Featured Investment Opportunities</h2>
          <p className="text-secondary-600 dark:text-secondary-300">Curated properties with verified returns and immediate tokenization</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuredProperties.map((property, index) => (
            <motion.div
              key={property.id}
              className="card group border border-transparent dark:border-secondary-700/60"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.15 }}
            >
              <div className="relative h-48">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute top-4 right-4 bg-white dark:bg-secondary-900 px-3 py-1 rounded-full text-primary-600 dark:text-primary-300 font-semibold text-sm shadow">
                  {property.status}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-secondary-900 dark:text-white">{property.title}</h3>
                <p className="text-secondary-600 dark:text-secondary-300 mb-4">{property.location}</p>

                <div className="flex justify-between items-center mb-4">
                  <div>
                    <p className="text-sm text-secondary-500 dark:text-secondary-400">Price</p>
                    <p className="font-semibold text-secondary-900 dark:text-white">${property.price.usd.toLocaleString()}</p>
                    <p className="text-sm text-primary-600 dark:text-primary-300">{property.price.eth} ETH</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-secondary-500 dark:text-secondary-400">ROI</p>
                    <p className="font-semibold text-green-600 dark:text-green-400">{property.roi}</p>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary-600 dark:text-secondary-300">Total Investors</span>
                    <span className="font-medium text-secondary-900 dark:text-white">{property.metrics.totalInvestors}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary-600 dark:text-secondary-300">Funded</span>
                    <span className="font-medium text-secondary-900 dark:text-white">{property.metrics.funded}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary-600 dark:text-secondary-300">Min Investment</span>
                    <span className="font-medium text-secondary-900 dark:text-white">{property.metrics.minInvestment}</span>
                  </div>
                </div>

                <Link
                  to={`/properties/${property.id}`}
                  className="btn w-full flex items-center justify-center"
                >
                  Invest Now
                  <FiArrowRight className="ml-2" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-secondary-50 dark:bg-secondary-900 pt-16 pb-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-secondary-900 dark:text-white">Why Choose GoldenCity</h2>
            <p className="text-secondary-600 dark:text-secondary-300">Experience the future of real estate investment</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {advantages.map((advantage, index) => (
              <motion.div
                key={index}
                className="bg-white dark:bg-secondary-800 p-6 rounded-lg shadow-md dark:shadow-black/30 text-center border border-transparent dark:border-secondary-700/60"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.15 }}
              >
                <advantage.icon className="text-4xl text-primary-600 dark:text-primary-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-secondary-900 dark:text-white">{advantage.title}</h3>
                <p className="text-secondary-600 dark:text-secondary-300">{advantage.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container">
        <div className="bg-primary-600 dark:bg-primary-700 rounded-2xl p-8 md:p-12 text-white text-center shadow-xl">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Investing?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto text-primary-50">
            Join thousands of investors already earning passive income through tokenized real estate.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link
              to="/properties"
              className="btn bg-white text-primary-600 hover:bg-primary-50 dark:bg-white dark:text-primary-700 justify-center"
            >
              Browse Properties
            </Link>
            <button
              type="button"
              className="btn bg-primary-700 hover:bg-primary-800 dark:bg-primary-800 dark:hover:bg-primary-900 justify-center"
            >
              <FaWallet className="mr-2" />
              Connect Wallet
            </button>
          </div>
        </div>
      </section>

      {/* Blog */}
      <div className="container py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h2 className="text-3xl font-bold mb-4 text-secondary-900 dark:text-white">Latest Insights</h2>
          <p className="text-secondary-600 dark:text-secondary-300">
            Stay informed with our latest articles and market analysis
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-secondary-800 rounded-lg shadow-md dark:shadow-black/30 overflow-hidden border border-transparent dark:border-secondary-700/60"
            >
              <Link to={`/blog/${post.slug}`}>
                <div className="relative h-48">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute top-4 right-4 bg-white dark:bg-secondary-900 px-3 py-1 rounded-full text-sm font-medium text-primary-600 dark:text-primary-300 shadow">
                    {categories.find(c => c.id === post.category)?.name}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-secondary-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-300 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-secondary-600 dark:text-secondary-300 mb-4">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center text-sm text-secondary-500 dark:text-secondary-400">
                    <FiUser className="mr-2" />
                    <span className="mr-4">{post.author}</span>
                    <FiClock className="mr-2" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>

      {/* FAQ Preview */}
      <section className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-secondary-900 dark:text-white">Frequently Asked Questions</h2>
            <p className="text-secondary-600 dark:text-secondary-300">Find answers to common questions about our platform, cryptocurrency payments, and real estate investment.</p>
          </div>
          <div className="space-y-8">
            {faqSections.map((section, sectionIndex) => (
              <div key={sectionIndex} className="bg-white dark:bg-secondary-800 rounded-lg shadow-md dark:shadow-black/30 overflow-hidden border border-transparent dark:border-secondary-700/60">
                <div className="divide-y divide-secondary-100 dark:divide-secondary-700">
                  {section.questions.map((item, questionIndex) => (
                    <div key={questionIndex} className="p-6">
                      <button
                        type="button"
                        className="w-full flex justify-between items-center text-left text-secondary-900 dark:text-white"
                        onClick={() => toggleSection(section.title, questionIndex)}
                        aria-expanded={!!openSections[`${section.title}-${questionIndex}`]}
                      >
                        <span className="font-medium">{item.question}</span>
                        {openSections[`${section.title}-${questionIndex}`] ? (
                          <FiChevronUp className="flex-shrink-0 ml-4" />
                        ) : (
                          <FiChevronDown className="flex-shrink-0 ml-4" />
                        )}
                      </button>
                      <AnimatePresence>
                        {openSections[`${section.title}-${questionIndex}`] && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <p className="mt-4 text-secondary-600 dark:text-secondary-300">
                              {item.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Discord CTA */}
      <section className="py-12 bg-primary-900 dark:bg-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
            <div>
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                Join Our Community
              </h2>
              <p className="mt-4 text-lg text-primary-100 dark:text-secondary-300">
                Connect with other crypto real estate investors, share insights, and get early access to new properties.
              </p>
              <dl className="mt-8 space-y-6">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-700 dark:bg-primary-800 text-white">
                      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                  </div>
                  <div className="ml-4">
                    <dt className="text-lg leading-6 font-medium text-white">
                      10,000+ Members
                    </dt>
                    <dd className="mt-2 text-base text-primary-100 dark:text-secondary-300">
                      Join a growing community of crypto-savvy real estate investors
                    </dd>
                  </div>
                </div>

                <div className="flex">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-700 dark:bg-primary-800 text-white">
                      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  </div>
                  <div className="ml-4">
                    <dt className="text-lg leading-6 font-medium text-white">
                      Weekly Events
                    </dt>
                    <dd className="mt-2 text-base text-primary-100 dark:text-secondary-300">
                      Educational webinars, market updates, and networking sessions
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-12 lg:mt-0 flex justify-center">
              <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-xl p-8 max-w-sm w-full border border-transparent dark:border-secondary-700/60">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-6">
                  Join Discord
                </h3>
                <p className="text-gray-500 dark:text-secondary-300 text-center mb-8">
                  Get instant access to our community and start connecting with other investors
                </p>
                <a
                  href="https://discord.gg/GoldenCity"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 md:py-4 md:text-lg md:px-10"
                >
                  Join Now
                </a>
                <p className="mt-4 text-sm text-gray-500 dark:text-secondary-400 text-center">
                  Already a member?{' '}
                  <a href="https://discord.gg/GoldenCity" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                    Sign in
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
