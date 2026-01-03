import { Alert } from "react-bootstrap";

const Messaging = ({variant, children}:any) => {
    return (
        <Alert variant={variant}>
            {children}
        </Alert>
    );
};

Messaging.defaultProps = {
    variant: 'info'
}

export default Messaging