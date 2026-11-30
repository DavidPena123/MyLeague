import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import { useLocation } from 'react-router-dom';

function EmailVerificationPage() {
    const { state } = useLocation();
    const email = typeof state?.email === 'string' ? state.email : '';
    const emailSent = typeof state?.emailSent === 'boolean' ? state.emailSent : null;

    return (
        <Container fluid="md" className="py-4">
            <Row className="justify-content-center">
                <Col xs={12} sm={10} md={8} lg={5}>
                    <Card>
                        <Card.Body>
                            <Card.Title as="h1" className="h3">Verify Your Email</Card.Title>
                            {email && <p>Account created for <strong>{email}</strong>.</p>}
                            {emailSent === true && (
                                <Alert variant="info" role="status">
                                    A six-digit confirmation code was sent to your email address.
                                    Check your inbox and spam folder.
                                </Alert>
                            )}
                            {emailSent === false && (
                                <Alert variant="warning" role="alert">
                                    Your account was created, but we couldn't send your confirmation email.
                                    You do not need to create another account.
                                </Alert>
                            )}
                            <p id="verification-help">
                                Use the six-digit code from your confirmation email to verify your account.
                                The code expires 15 minutes after it is created.
                            </p>
                            <p id="verification-status" className="text-secondary">
                                Code verification and Send it again are not connected yet.
                            </p>
                            <Form.Group className="mb-3" controlId="verificationCode">
                                <Form.Label>Verification code</Form.Label>
                                <Form.Control
                                    type="text"
                                    inputMode="numeric"
                                    autoComplete="one-time-code"
                                    maxLength={6}
                                    pattern="[0-9]{6}"
                                    placeholder="6-digit code"
                                    aria-describedby="verification-help verification-status"
                                    disabled
                                />
                            </Form.Group>
                            <div className="d-flex flex-wrap gap-2">
                                <Button variant="primary" aria-describedby="verification-status" disabled>
                                    Verify Email
                                </Button>
                                <Button variant="outline-primary" aria-describedby="verification-status" disabled>
                                    Send it again
                                </Button>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default EmailVerificationPage;
