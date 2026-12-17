// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const { artifacts, ethers } = require('hardhat');
const { setCode } = require('@nomicfoundation/hardhat-network-helpers');
const { generators } = require('./random');

const forceDeployCode = (name, address = generators.address(), runner = ethers.provider) =>
  artifacts
    .readArtifact(name)
    .then(({ abi, deployedBytecode }) =>
      setCode(address, deployedBytecode).then(() => new ethers.Contract(address, abi, runner)),
    );

module.exports = {
  forceDeployCode,
};
