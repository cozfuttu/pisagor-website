// SPDX-License-Identifier: MIT

pragma solidity ^0.8.7;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";


contract Sample is ERC20, Ownable{

    constructor() ERC20("SampleToken","SMT"){

    }

    function burn(uint256 amount) public {
        _burn(msg.sender, amount);
    }

    // ======== MAX SUPPLY ========

    uint256 public MAX_SUPPLY;

    function mint(address to, uint256 amount) external onlyOwner{
        if(totalSupply() + amount > MAX_SUPPLY){
            amount = MAX_SUPPLY - totalSupply();
        }

        _mint(to, amount);

    }



    // ======== ANTI WHALE ========

    uint16 public maxTransferPercentage;

    mapping (address => bool) private antiWhaleWhitelist;

    error AntiWhale();

    function setMaxTransferPercentage(uint16 percentage) external onlyOwner {
        if(percentage > 10000) revert("Value must be 10000 or less!");
        maxTransferPercentage = percentage;
    }

    function setAntiWhaleWhitelist(address user, bool status) external onlyOwner {
        antiWhaleWhitelist[user] = status;
    }


    function getMaxTransferAmount() public view returns(uint256 maxTransferAmount){
        maxTransferAmount = totalSupply() * maxTransferPercentage / 10000;
    }

    function getAntiWhaleWhitelist(address user) public view returns(bool){
        return antiWhaleWhitelist[user];
    }

    function _beforeTokenTransfer(
        address from,
        address to,
        uint256 amount
    ) internal virtual override {
        if(from == address(0) || to == address(0)) return;
        if(getAntiWhaleWhitelist(from) || getAntiWhaleWhitelist(to)) return;
        if(amount > getMaxTransferAmount()) revert AntiWhale();
    }

    // ======== TRANSFER TAX ========
    /*
    uint16 public transferTaxPercentage;

    mapping (address => bool) private transferTaxWhitelist;

    function setTransferTaxPercentage(uint16 percentage) external onlyOwner {
        if(percentage > 10000) revert("Value must be 10000 or less!");
        transferTaxPercentage = percentage;
    }

    function setTransferTaxWhitelist(address user, bool status) public {
        transferTaxWhitelist[user] = status;
    }

    function getTaxAmount(uint256 amount) private view returns(uint256 taxAmount){
        taxAmount = amount * transferTaxPercentage / 10000;
    }

    function getTransferTaxWhitelist(address user) public view returns(bool) {
        transferTaxWhitelist[user];
    }

    function _beforeTokenTransfer(
        address from,
        address to,
        uint256 amount
    ) internal virtual override {
        if(from == address(0) || to == address(0)) return;
        if(getTransferTaxWhitelist(from) || getTransferTaxWhitelist(to)) return;
    }
    */
}

contract SampleToken is ERC20, Ownable{

    constructor() ERC20("SampleToken","SMT"){

    }

    function burn(uint256 amount) public {
        _burn(msg.sender, amount);
    }

    function mint(address to, uint256 amount) external onlyOwner{
        _mint(to, amount);
    }

}

contract SampleTokenWithLimitedSupply is ERC20, Ownable{

    constructor(uint256 _maxSupply) ERC20("SampleToken","SMT"){
        MAX_SUPPLY = _maxSupply;
    }

    function burn(uint256 amount) public {
        _burn(msg.sender, amount);
    }

    // ======== MAX SUPPLY ========

    uint256 public immutable MAX_SUPPLY;

    function mint(address to, uint256 amount) external onlyOwner{
        if(totalSupply() + amount > MAX_SUPPLY){
            amount = MAX_SUPPLY - totalSupply();
        }

        _mint(to, amount);

    }

}

contract SampleTokenWithAntiWhale is ERC20, Ownable{

    constructor(uint16 _maxTransferPercentage) ERC20("SampleToken","SMT"){
        if(_maxTransferPercentage > 10000) revert("Value must be 10000 or less!");
        maxTransferPercentage = _maxTransferPercentage;
    }

    function burn(uint256 amount) public {
        _burn(msg.sender, amount);
    }

    function mint(address to, uint256 amount) external onlyOwner{
        _mint(to, amount);
    }

    // ======== ANTI WHALE ========

    uint16 public maxTransferPercentage;

    mapping (address => bool) private antiWhaleWhitelist;

    error AntiWhale();

    function setMaxTransferPercentage(uint16 percentage) external onlyOwner {
        if(percentage > 10000) revert("Value must be 10000 or less!");
        maxTransferPercentage = percentage;
    }

    function setAntiWhaleWhitelist(address user, bool status) external onlyOwner {
        antiWhaleWhitelist[user] = status;
    }


    function getMaxTransferAmount() public view returns(uint256 maxTransferAmount){
        maxTransferAmount = totalSupply() * maxTransferPercentage / 10000;
    }

    function getAntiWhaleWhitelist(address user) public view returns(bool){
        return antiWhaleWhitelist[user];
    }

    function _beforeTokenTransfer(
        address from,
        address to,
        uint256 amount
    ) internal virtual override {
        if(from == address(0) || to == address(0)) return;
        if(getAntiWhaleWhitelist(from) || getAntiWhaleWhitelist(to)) return;
        if(amount > getMaxTransferAmount()) revert AntiWhale();
    }

}

contract SampleTokenWithAll is ERC20, Ownable{

    constructor(uint256 _maxSupply, uint16 _maxTransferPercentage) ERC20("SampleToken","SMT"){
        MAX_SUPPLY = _maxSupply;

        if(_maxTransferPercentage > 10000) revert("Value must be 10000 or less!");
        maxTransferPercentage = _maxTransferPercentage;
    }

    function burn(uint256 amount) public {
        _burn(msg.sender, amount);
    }

    // ======== MAX SUPPLY ========

    uint256 public immutable MAX_SUPPLY;

    function mint(address to, uint256 amount) external onlyOwner{
        if(totalSupply() + amount > MAX_SUPPLY){
            amount = MAX_SUPPLY - totalSupply();
        }

        _mint(to, amount);

    }



    // ======== ANTI WHALE ========

    uint16 public maxTransferPercentage;

    mapping (address => bool) private antiWhaleWhitelist;

    error AntiWhale();

    function setMaxTransferPercentage(uint16 percentage) external onlyOwner {
        if(percentage > 10000) revert("Value must be 10000 or less!");
        maxTransferPercentage = percentage;
    }

    function setAntiWhaleWhitelist(address user, bool status) external onlyOwner {
        antiWhaleWhitelist[user] = status;
    }


    function getMaxTransferAmount() public view returns(uint256 maxTransferAmount){
        maxTransferAmount = totalSupply() * maxTransferPercentage / 10000;
    }

    function getAntiWhaleWhitelist(address user) public view returns(bool){
        return antiWhaleWhitelist[user];
    }

    function _beforeTokenTransfer(
        address from,
        address to,
        uint256 amount
    ) internal virtual override {
        if(from == address(0) || to == address(0)) return;
        if(getAntiWhaleWhitelist(from) || getAntiWhaleWhitelist(to)) return;
        if(amount > getMaxTransferAmount()) revert AntiWhale();
    }

}