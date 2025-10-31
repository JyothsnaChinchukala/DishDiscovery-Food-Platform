# Deployment Guide

This guide covers deploying DishDiscovery to production environments using AWS services.

## Architecture Overview

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   CloudFront    │    │   API Gateway    │    │   Lambda        │
│   (Frontend)    │────│   (Backend API)  │────│   Functions     │
└─────────────────┘    └──────────────────┘    └─────────────────┘
         │                        │                        │
         │                        │                        │
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   S3 Bucket     │    │   EC2/ECS        │    │   RDS MySQL     │
│   (Static Site) │    │   (Express App)  │    │   (Database)    │
└─────────────────┘    └──────────────────┘    └─────────────────┘
```

## Prerequisites

- AWS Account with appropriate permissions
- AWS CLI configured
- Domain name (optional)
- SSL certificate (for custom domain)

## Backend Deployment

### Option 1: AWS Lambda + API Gateway (Serverless)

1. **Package Lambda Functions**

```bash
cd dishdiscovery-backend/src/lambdas/home
zip -r home-function.zip .

cd ../cart/add-cart-item
zip -r add-cart-item.zip .
```

2. **Deploy to Lambda**

```bash
aws lambda create-function \
  --function-name dishdiscovery-home \
  --runtime nodejs18.x \
  --role arn:aws:iam::your-account:role/lambda-execution-role \
  --handler index.handler \
  --zip-file fileb://home-function.zip
```

3. **Configure API Gateway**

- Create REST API
- Configure routes (/api/foods, /api/cart, etc.)
- Deploy to stage (prod/dev)

### Option 2: AWS EC2 (Traditional Server)

1. **Launch EC2 Instance**

```bash
# Ubuntu 20.04 LTS recommended
sudo apt update
sudo apt install nodejs npm nginx -y
```

2. **Deploy Application**

```bash
# Clone repository
git clone https://github.com/yourusername/dishdiscovery.git
cd dishdiscovery/dishdiscovery-backend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with production values

# Start with PM2
npm install -g pm2
pm2 start server.js --name dishdiscovery-backend
pm2 startup
pm2 save
```

3. **Configure Nginx**

```nginx
server {
    listen 80;
    server_name your-api-domain.com;

    location / {
        proxy_pass http://localhost:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Frontend Deployment

### Build for Production

```bash
cd dishdiscovery-frontend
npm run build
```

### Deploy to S3 + CloudFront

1. **Create S3 Bucket**

```bash
aws s3 mb s3://dishdiscovery-frontend
aws s3 website s3://dishdiscovery-frontend --index-document index.html
```

2. **Upload Build Files**

```bash
aws s3 sync build/ s3://dishdiscovery-frontend --delete
```

3. **Configure CloudFront**

```bash
aws cloudfront create-distribution \
  --distribution-config file://cloudfront-config.json
```

## Database Setup

### RDS MySQL Configuration

1. **Create RDS Instance**

```bash
aws rds create-db-instance \
  --db-instance-identifier dishdiscovery-db \
  --db-instance-class db.t3.micro \
  --engine mysql \
  --master-username admin \
  --master-user-password your-secure-password \
  --allocated-storage 20
```

2. **Configure Security Groups**

- Allow inbound MySQL (3306) from application servers
- Restrict access to known IP ranges

3. **Initialize Database Schema**

```sql
-- Run your database migration scripts
-- Example:
CREATE DATABASE dishdiscovery_db;
USE dishdiscovery_db;

-- Create tables for users, food_items, cart_items, etc.
```

## Environment Variables

### Production Environment Setup

Create production `.env` file:

```env
# Database
DB_HOST=your-rds-endpoint.region.rds.amazonaws.com
DB_PORT=3306
DB_USER=admin
DB_PASSWORD=your-secure-password
DB_NAME=dishdiscovery_db

# AWS Services
S3_BUCKET=dishdiscovery-images-prod
REGION=us-east-1
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key

# Application
NODE_ENV=production
PORT=8000
JWT_SECRET=your-jwt-secret

# Cognito
COGNITO_USER_POOL_ID=your-user-pool-id
COGNITO_CLIENT_ID=your-client-id
```

## Monitoring & Logging

### CloudWatch Setup

```bash
# Install CloudWatch agent
wget https://s3.amazonaws.com/amazoncloudwatch-agent/linux/amd64/latest/AmazonCloudWatchAgent.zip
```

### Application Logging

```javascript
// Add to your Express app
const winston = require("winston");
const CloudWatchTransport = require("winston-cloudwatch");

const logger = winston.createLogger({
  transports: [
    new CloudWatchTransport({
      logGroupName: "dishdiscovery-backend",
      logStreamName: "application-logs",
    }),
  ],
});
```

## Security Considerations

1. **Environment Variables**: Never commit `.env` files
2. **HTTPS**: Always use SSL in production
3. **CORS**: Configure proper CORS settings
4. **Rate Limiting**: Implement API rate limiting
5. **Input Validation**: Validate all user inputs
6. **Database**: Use connection pooling and prepared statements

## Performance Optimization

1. **Frontend**:

   - Enable gzip compression
   - Optimize images
   - Use CDN for static assets
   - Implement lazy loading

2. **Backend**:
   - Use connection pooling
   - Implement caching (Redis)
   - Optimize database queries
   - Use horizontal scaling

## Backup Strategy

1. **Database**: Enable automated RDS backups
2. **Images**: S3 versioning and cross-region replication
3. **Code**: Git repository backups

## Rollback Plan

1. **Frontend**: Previous CloudFront distribution
2. **Backend**: Previous EC2 AMI or Lambda version
3. **Database**: RDS point-in-time recovery

## Cost Optimization

1. **Use AWS Free Tier** where possible
2. **Right-size EC2 instances**
3. **Implement auto-scaling**
4. **Monitor usage with AWS Cost Explorer**
5. **Use Reserved Instances** for predictable workloads

## Troubleshooting

### Common Issues

1. **CORS Errors**: Check API Gateway CORS configuration
2. **Database Connection**: Verify security groups and credentials
3. **Lambda Timeouts**: Increase timeout settings
4. **S3 Access**: Check bucket policies and IAM permissions

### Health Checks

Implement health check endpoints:

```javascript
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});
```

For additional support, refer to AWS documentation or open an issue in the repository.
