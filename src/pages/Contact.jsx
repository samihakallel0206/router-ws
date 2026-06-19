import Form from 'react-bootstrap/Form';
import { useParams } from 'react-router-dom';

const Contact = () => {
  const params = useParams()
  console.log(params)
  return (
    <div className="page">
      <h1>Contact us ....</h1>
       <Form className='container'>
      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Email address</Form.Label>
        <Form.Control type="email" placeholder="name@example.com" />
      </Form.Group>
      <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
        <Form.Label>Example textarea</Form.Label>
        <Form.Control as="textarea" rows={3} />
      </Form.Group>
    </Form>
    <hr/>
    <h6>Le paramètre de mon url {params.title}</h6>
  
    </div>
  )
}

export default Contact