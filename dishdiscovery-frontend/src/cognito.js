import { CognitoUserPool } from "amazon-cognito-identity-js";

const poolData = {
  UserPoolId: "us-east-1_vaA8Xcm3g", // e.g., us-east-1_Abc123XYZ
  ClientId: "1j5aiodl0eilcci8vnpei8vpat", // your App client ID
};

const userPool = new CognitoUserPool(poolData);
export default userPool;
