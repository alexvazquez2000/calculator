import PropTypes from 'prop-types';

const Button = ({ label, handleClick, isOperator=false} ) => {
    const handleButtonClick = (e) => {
        handleClick(e.target.textContent)
    };
    const cName = 'button' + (isOperator?" button-operator":"");
    return (
        <button onClick={handleButtonClick} className={cName}>{label}</button>
    );

}

export default Button;

Button.protoTypes  = {
  label: PropTypes.string.isRequired
};
