// Simplified semantic concept graph for Anni Concepts.
// The graph displays ONLY published notes and their broad domain hubs.
// Upcoming topics live in `upcoming` and render as a tidy list beside the graph.
window.CONCEPTS_GRAPH = {
  domains: [
    {
      id: 'unsupervised',
      label: ['Unsupervised', 'Learning'],
      title: 'Unsupervised Learning',
      color: 'var(--c1)',
      x: 138,
      y: 102,
      r: 54,
      summary: 'Finding structure in unlabeled data: clustering, projections, and latent representations.'
    },
    {
      id: 'math',
      label: ['Math', 'Foundations'],
      title: 'Math Foundations',
      color: 'var(--text-muted)',
      x: 138,
      y: 300,
      r: 52,
      summary: 'Linear algebra, norms, geometry, and matrix calculus powering every ML algorithm.'
    },
    {
      id: 'probability',
      label: ['Probability', '& Stats'],
      title: 'Probability & Stats',
      color: 'var(--c3)',
      x: 492,
      y: 92,
      r: 52,
      summary: 'Distributions, likelihood, Bayesian priors, and the statistical backbone of ML.'
    },
    {
      id: 'rl',
      label: ['Reinforcement', 'Learning'],
      title: 'Reinforcement Learning',
      color: 'var(--c2)',
      x: 536,
      y: 222,
      r: 54,
      summary: 'Sequential decision making, MDPs, policy gradients, and preference alignment.'
    },
    {
      id: 'dl',
      label: ['Deep Learning', '& GenAI'],
      title: 'Deep Learning & GenAI',
      color: 'var(--c4)',
      x: 462,
      y: 332,
      r: 54,
      summary: 'Neural architectures, attention, post-training, and modern generative models.'
    }
  ],
  posts: [
    {
      id: 'kmeans',
      label: 'K-Means Clustering',
      title: 'How K-Means Clustering Works',
      url: '../posts/k-means/',
      color: 'var(--c1)',
      domains: ['unsupervised', 'math'],
      x: 295,
      y: 202,
      summary: 'Partition unlabeled points into k clusters by alternating nearest-center assignment and mean updates to minimize squared distance J.'
    }
  ],
  upcoming: [
    { title: 'k-means++', domain: 'Unsupervised Learning' },
    { title: 'PCA & Autoencoders', domain: 'Unsupervised Learning' },
    { title: 'Classic Probability Distributions', domain: 'Probability & Stats' },
    { title: 'MLE & MAP', domain: 'Probability & Stats' },
    { title: 'Linear Regression & Regularization', domain: 'Supervised Learning' },
    { title: 'Gradient Descent & SGD', domain: 'Supervised Learning' },
    { title: 'Transformers & Attention', domain: 'Deep Learning & GenAI' },
    { title: 'Direct Preference Optimization (DPO)', domain: 'Deep Learning & GenAI' },
    { title: 'MDPs & Bellman Equations', domain: 'Reinforcement Learning' },
    { title: 'Policy Gradients & A2C', domain: 'Reinforcement Learning' },
    { title: 'Diffusion Models', domain: 'Deep Learning & GenAI' }
  ]
};
