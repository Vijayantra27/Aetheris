from .conftest import client


def test_session():

    response = client.get("/session/")

    assert response.status_code == 200