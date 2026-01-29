const { Octokit } = require('@octokit/rest');
const config = require('../config/appConfig');
const logger = require('../utils/logger');

/**
 * GitHub Service
 * Handles GitHub API interactions and repository operations
 */
class GitHubService {
  constructor() {
    this.octokit = null;
    this.isInitialized = false;
  }

  /**
   * Initialize GitHub service
   */
  async initialize() {
    try {
      if (!config.services.github.enabled || !config.services.github.token) {
        logger.warn('GitHub service is not configured. Skipping initialization.');
        return;
      }

      this.octokit = new Octokit({
        auth: config.services.github.token,
        userAgent: 'AutoPilotDev/1.0.0',
      });

      // Test connection
      try {
        const { data: user } = await this.octokit.users.getAuthenticated();
        logger.info(`✅ GitHub service initialized. Authenticated as: ${user.login}`);
      } catch (authError) {
        logger.warn(`GitHub authentication failed: ${authError.message}. Service will work with limited functionality.`);
      }
      
      this.isInitialized = true;
      return true;
    } catch (error) {
      logger.error(`Failed to initialize GitHub service: ${error.message}`);
      // Don't throw error, service is optional
      return false;
    }
  }

  /**
   * Get repository information
   */
  async getRepository(owner, repo) {
    if (!this.isInitialized) {
      throw new Error('GitHub service is not initialized');
    }

    try {
      const { data } = await this.octokit.repos.get({
        owner,
        repo,
      });
      return data;
    } catch (error) {
      logger.error(`Error fetching repository ${owner}/${repo}: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get repository contents
   */
  async getRepositoryContents(owner, repo, path = '') {
    if (!this.isInitialized) {
      throw new Error('GitHub service is not initialized');
    }

    try {
      const { data } = await this.octokit.repos.getContent({
        owner,
        repo,
        path,
      });
      return data;
    } catch (error) {
      logger.error(`Error fetching repository contents: ${error.message}`);
      throw error;
    }
  }

  /**
   * Parse GitHub repository URL
   */
  parseRepositoryUrl(url) {
    try {
      const urlPattern = /github\.com[\/:]([^\/]+)\/([^\/]+)(?:\.git)?(?:\/(?:tree|blob)\/([^\/]+)(?:\/(.+))?)?/;
      const match = url.match(urlPattern);
      
      if (!match) {
        throw new Error('Invalid GitHub repository URL');
      }

      return {
        owner: match[1],
        repo: match[2].replace('.git', ''),
        branch: match[3] || 'main',
        path: match[4] || '',
        fullName: `${match[1]}/${match[2].replace('.git', '')}`,
        url: `https://github.com/${match[1]}/${match[2].replace('.git', '')}`,
      };
    } catch (error) {
      logger.error(`Error parsing repository URL: ${error.message}`);
      throw error;
    }
  }

  /**
   * Validate repository URL
   */
  async validateRepositoryUrl(url) {
    try {
      const repoInfo = this.parseRepositoryUrl(url);
      await this.getRepository(repoInfo.owner, repoInfo.repo);
      return { valid: true, repoInfo };
    } catch (error) {
      return { valid: false, error: error.message };
    }
  }

  /**
   * Get repository branches
   */
  async getBranches(owner, repo) {
    if (!this.isInitialized) {
      throw new Error('GitHub service is not initialized');
    }

    try {
      const { data } = await this.octokit.repos.listBranches({
        owner,
        repo,
      });
      return data.map(branch => branch.name);
    } catch (error) {
      logger.error(`Error fetching branches: ${error.message}`);
      throw error;
    }
  }

  /**
   * Create a file in repository
   */
  async createFile(owner, repo, path, content, message, branch = 'main') {
    if (!this.isInitialized) {
      throw new Error('GitHub service is not initialized');
    }

    try {
      const { data } = await this.octokit.repos.createOrUpdateFileContents({
        owner,
        repo,
        path,
        message,
        content: Buffer.from(content).toString('base64'),
        branch,
      });
      return data;
    } catch (error) {
      logger.error(`Error creating file: ${error.message}`);
      throw error;
    }
  }
}

// Export singleton instance
const githubService = new GitHubService();

module.exports = githubService;
