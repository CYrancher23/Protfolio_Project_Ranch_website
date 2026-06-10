//import React from 'react';
import {Link} from "react-router-dom";
import "./Employee.scss"



function Employee() {
    return (
        <div id="background_img">
            <div className="employee">
                <div className="employee__card">
                    <div className="employee__info">
                        <h1 className="employee__title">Employee Login</h1>
                        <p className="employee__text">Username</p>
                        <input className="form__box--regular" name="name"/>
                        <p className="employee__text">Password</p>
                        <input className="form__box--regular" name="name"/>
                        <div className="employee__container-button">
                        <Link className="employee__link" to="/employee/cow/prices"><button className="home__button">Get A Quote</button></Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}


export default Employee