# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in AutoPilotDev, please do **NOT** open a public issue. Instead, please report it to us privately.

### How to Report

Send an email to: `security@autopilotdev.example.com` with:
- Description of the vulnerability
- Steps to reproduce (if applicable)
- Potential impact
- Suggested fix (if you have one)

### Response Timeline

We will:
1. Acknowledge receipt of your report within 24 hours
2. Investigate and validate the vulnerability
3. Work on a fix and plan a release
4. Coordinate the public disclosure timing with you

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.x.x   | :white_check_mark: |
| 0.x.x   | :x:                |

## Security Best Practices

When using AutoPilotDev:

1. **Keep dependencies updated**: Run `npm update` regularly
2. **Use environment variables**: Never commit `.env` files
3. **Rotate secrets**: Regularly change API keys and tokens
4. **Use HTTPS**: Always use HTTPS in production
5. **Enable authentication**: Don't use DISABLE_AUTH in production
6. **Monitor logs**: Review application logs for suspicious activity
7. **Update regularly**: Install security patches promptly

## Known Security Considerations

- The application requires valid credentials for core operations
- API keys and tokens should be stored securely
- CORS is restricted to configured origins
- Database credentials should be stored in environment variables
- SSL/TLS certificates should be valid and up-to-date

## Security Updates

We release security patches as needed and will notify users through:
- GitHub Security Advisories
- Release notes
- Announcements in discussions

---

Thank you for helping keep AutoPilotDev secure!
