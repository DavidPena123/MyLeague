import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button'
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Spinner from 'react-bootstrap/Spinner';
import { useState } from 'react';
import { Link } from 'react-router-dom';

function LoginPage() {

    const [isLoading, setIsLoading] = useState(false);
    const { setUser } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        // email and password are already in state here

        setIsLoading(true);

        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });
            const data = await res.json();

            if (res.ok) {
                // 200: data is { message, user: { id, role } }
                setUser(data.user);
            }
            // 400 or 401: data.message says why. Showing it is a separate story.
        } catch (err) {
            // the server couldn't be reached
            console.error(err);
        } finally {
            setIsLoading(false); // runs whether the request worked or failed
        }
    };

    return (
        <Container fluid="md">
            <Row className="justify-content-center">
                <Col xs={12} sm={10} md={8} lg={5}>
                    <Card className="text-center">
                        <Card.Header></Card.Header>
                        <Card.Body>
                            <Form onSubmit={handleSubmit}>

                                <Form.Group className="my-3" controlId="loginEmail">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control
                                        size="lg"
                                        type="email"
                                        name="email"
                                        autoComplete="email"
                                        placeholder="Enter email"
                                        value={email}
                                        onChange={(event) => setEmail(event.target.value)}
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="loginPassword">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control
                                        size="lg"
                                        type="password"
                                        name="password"
                                        autoComplete="current-password"
                                        placeholder="Password"
                                        value={password}
                                        onChange={(event) => setPassword(event.target.value)}
                                    />
                                </Form.Group>
                                <Button type="submit" variant="primary" size="lg" disabled={isLoading}>
                                    {isLoading ? <Spinner as="span" animation="border" size="sm" /> : "Log in"}
                                </Button>
                            </Form>
                        </Card.Body>
                        <div className=" mt-3">
                            <Button as={Link} to="/create-account" variant="link" className="py-2">
                                Create New Account
                            </Button>
                        </div>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}
export default LoginPage;