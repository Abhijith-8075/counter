import React from 'react'
import { Container, Navbar } from 'react-bootstrap'


function Header() {
    return (
        <div>
            <Navbar className="bg-info">
                <Container  >
                    <Navbar.Brand className='text-light fw-bolder' >
                        <img
                            alt=""
                            src="https://tse2.mm.bing.net/th/id/OIP.BLDRM7muktF7wAf5ly75vgHaE8?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3"
                            width="30"
                            height="30"
                            className="d-inline-block align-top"
                        />{' '}
                        Counter-App
                    </Navbar.Brand>
                </Container>
            </Navbar>
        </div>
    )
}

export default Header
