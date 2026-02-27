function About() {
  const sections = [
    {
      title: "Why Stocks Matter",
      content:
        "Stocks are important because they represent ownership in real businesses that create products, jobs, and long-term economic value. When you invest in quality companies, your money participates in growth rather than remaining idle. This helps investors build wealth over time and manage the impact of inflation on savings. Stock ownership also encourages financial discipline, because successful investing requires planning, patience, and regular review. In modern financial systems, equities are considered a major long-term asset class for individuals and institutions. They can support future goals such as education, retirement, housing, or family security. Responsible stock participation strengthens both personal finance and the broader economy by funding productive companies.",
    },
    {
      title: "How To Buy Stocks Properly",
      content:
        "A proper buying process starts with research, not trend following. Investors should evaluate revenue growth, profit quality, debt levels, management credibility, and business durability before entering any position. It is advisable to define a maximum allocation per stock so one mistake does not damage the full portfolio. Instead of investing all funds in one transaction, many investors buy in multiple phases to reduce timing pressure. Diversification across sectors can further reduce concentration risk. Every buy decision should be documented with a reason, a holding horizon, and expected risk level. This structured method improves consistency and helps avoid emotional decisions during market volatility.",
    },
    {
      title: "When To Buy",
      content:
        "Good buying opportunities often appear when strong companies trade at fair or attractive valuations. Market corrections can create discounted entries, but only when business fundamentals remain healthy. Investors should avoid buying solely due to social hype or short-term momentum. A stronger approach is to match entry timing with valuation comfort, earnings visibility, and portfolio strategy. Systematic investing can also help by spreading purchases over time. Before buying, confirm the stock aligns with your objective, whether growth, stability, or dividend income. In disciplined investing, timing is useful, but business quality and risk control are more important than perfect price prediction.",
    },
    {
      title: "Where To Buy",
      content:
        "Stocks should be purchased through registered brokers connected to recognized exchanges. Investors should use verified platforms with transparent fee structures, reliable order execution, and strong account security. A proper broker setup includes KYC compliance, bank linkage, and risk-aware order types. Understanding market hours, liquidity, and order behavior is also essential for clean execution. Choosing where to buy is not only about convenience; it is also about safety, compliance, and operational clarity. A professional investing workflow always includes record keeping, confirmation checks, and awareness of transaction charges. Reliable infrastructure helps investors focus on decisions instead of execution errors.",
    },
    {
      title: "How To Sell Stocks",
      content:
        "Selling should be treated as a planned strategy, not a reaction to fear. Investors can use full exits or partial exits depending on goals, valuation levels, and portfolio balance requirements. A strong selling framework includes predefined triggers such as thesis failure, overvaluation, or risk reduction. It is also wise to review taxes, costs, and liquidity before executing large sells. Professional portfolio management views selling as an optimization tool, not merely profit booking. Keeping a written reason for each exit helps improve future judgement and prevents repetitive mistakes. Consistent sell discipline is one of the key traits of long-term successful investors.",
    },
    {
      title: "When To Sell",
      content:
        "A stock can be sold when the original investment thesis no longer holds true. This may happen when earnings weaken, debt risk rises, governance quality declines, or industry dynamics materially change. Selling is also reasonable when valuation becomes excessively high compared with realistic growth expectations. Portfolio rebalancing is another valid reason, especially when one position becomes too large and increases concentration risk. Investors should avoid holding weak businesses only to recover past purchase prices. Clear exit rules protect capital and improve long-term decision quality. In disciplined investing, timely exits are as important as intelligent entries.",
    },
    {
      title: "Risk Management Principles",
      content:
        "Risk management is the foundation of sustainable investing. No stock is guaranteed, so exposure limits, diversification, and periodic review are essential. Investors should avoid using money needed for short-term obligations in high-volatility assets. It is helpful to maintain a cash buffer and rebalance portfolios at planned intervals. Position sizing should reflect conviction and risk tolerance, not excitement. Emotional behavior during sharp market moves often leads to avoidable losses. A structured risk framework allows investors to remain calm, objective, and consistent through different market cycles.",
    },
    {
      title: "Long-Term Investing Mindset",
      content:
        "Long-term success in stocks is usually built through consistency rather than aggressive short-term trading. Investors who follow a process of research, phased buying, disciplined holding, and objective selling generally achieve better outcomes over time. Patience allows quality businesses to compound value, while frequent impulsive actions can reduce returns. Regular review is necessary, but constant reaction is not. A mature investing mindset focuses on probability, risk control, and gradual improvement. With clear goals and realistic expectations, stock investing becomes a practical wealth-building journey. Discipline, not prediction, remains the strongest advantage in the market.",
    },
  ];

  return (
    <div className="space-y-6">
      <section className="ui-panel shine-line card-3d p-7">
        <h1 className="text-3xl font-bold text-white">About Us</h1>
        <p className="mt-4 max-w-4xl text-sm leading-7 text-neutral-300">
          This page provides structured guidance for learning stock investing in a practical, formal way.
          Each section below explains one part of the process so information is clear, distributed, and easy
          to review while making real investment decisions.
        </p>
      </section>

      <section className="space-y-4">
        {sections.map((section) => (
          <article key={section.title} className="ui-panel card-3d p-6">
            <h2 className="text-xl font-semibold text-white">{section.title}</h2>
            <p className="mt-3 text-sm leading-7 text-neutral-300">{section.content}</p>
          </article>
        ))}
      </section>

      <section className="ui-panel shine-line card-3d p-6">
        <h2 className="text-xl font-semibold text-white">About This Website</h2>
        <p className="mt-3 text-sm leading-7 text-neutral-300">
          This Stock Dashboard website is designed to provide a clean, professional, and practical investing
          workspace for users at different experience levels. It combines stock discovery, portfolio tracking,
          transaction history, and profile management in one structured interface so that users can make better,
          data-informed decisions. The goal of this platform is not just to display information, but to support
          disciplined investing behavior through clarity, consistency, and ease of use. By integrating search,
          allocation visibility, and activity records, the website helps users stay organized and focused on
          long-term financial planning rather than short-term market noise.
        </p>
      </section>
    </div>
  );
}

export default About;
