import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const EmpEdit = () => {
  const { empid } = useParams();
  //const [empdata, setEmpdata] = useState({});

  useEffect(() => {
    fetch("https://68db330123ebc87faa323a7c.mockapi.io/employee/" + empid)
      .then((res) => {
        return res.json();
      })
      .then((resp) => {
        setId(resp.id);
        setName(resp.name);
        setEmail(resp.email);
        setPhone(resp.phone);
        setActive(resp.active);
        setBirthdate(resp.birthdate || "");
        setSex(resp.sex || "");
      })
      .catch((err) => {
        console.log(err.message);
      });
  }, [empid]);
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [active, setActive] = useState(true);
  const [validation, setValidation] = useState(false);
  const navigate = useNavigate();
  const [birthdate, setBirthdate] = useState("");
  const [sex, setSex] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim() === "") {
      alert("이름을 입력해주세요.");
      return;
    } else if (email.trim() === "") {
      alert("이메일을 입력해주세요.");
      return;
    } else if (phone.trim() === "") {
      alert("전화번호를 입력해주세요.");
      return;
    }

    const empdata = { id, name, birthdate, sex, email, phone, active };

    fetch("https://68db330123ebc87faa323a7c.mockapi.io/employee/" + empid, {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(empdata),
    })
      .then((res) => {
        alert("Saved successfully.");
        navigate("/");
      })
      .catch((err) => {
        console.log(err.message);
      });
  };
  return (
    <div>
      <div className="row">
        <div className="offset-lg-3 col-lg-6">
          <form className="container" onSubmit={handleSubmit}>
            <div className="card" style={{ textAlign: "left" }}>
              <div className="card-title">
                <h2>Employee Edit</h2>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-lg-12">
                    <div className="form-group">
                      <label>ID</label>
                      <input
                        value={id}
                        disabled="disabled"
                        className="form-control"
                      ></input>
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="form-group">
                      <label>Name</label>
                      <input
                        onMouseDown={(e) => setValidation(true)}
                        //required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="form-control"
                      ></input>
                      {name.length === 0 && validation && (
                        <span className="text-danger">Enter the name</span>
                      )}
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="form-group">
                      <label>Birthdate</label>
                      <input
                        onMouseDown={(e) => setValidation(true)}
                        //required
                        value={birthdate}
                        onChange={(e) => setBirthdate(e.target.value)}
                        className="form-control"
                      ></input>
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="form-group">
                      <label>Sex</label>
                      <div>
                        <div className="form-check form-check-inline">
                          <input
                            type="radio"
                            id="male"
                            name="sex"
                            value="Male"
                            checked={sex === "Male"}
                            onChange={(e) => setSex(e.target.value)}
                            className="form-check-input"
                          //required
                          />
                          <label className="form-check-label" htmlFor="male">
                            남성
                          </label>
                        </div>
                        <div className="form-check form-check-inline">
                          <input
                            type="radio"
                            id="female"
                            name="sex"
                            value="Female"
                            checked={sex === "Female"}
                            onChange={(e) => setSex(e.target.value)}
                            className="form-check-input"
                          //required
                          />
                          <label className="form-check-label" htmlFor="female">
                            여성
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="form-group">
                      <label>Email</label>
                      <input
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="form-control"
                      ></input>
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="form-group">
                      <label>Phone</label>
                      <input
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="form-control"
                      ></input>
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="form-check">
                      <input
                        checked={active}
                        onChange={(e) => setActive(e.target.checked)}
                        type="checkbox"
                        className="form-check-input"
                      ></input>
                      <label className="form-check-label">Is Active</label>
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="form-group">
                      <button className="btn btn-warning" type="submit">
                        Save
                      </button>
                      <Link to="/" className="btn btn-danger">
                        Back
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EmpEdit;
