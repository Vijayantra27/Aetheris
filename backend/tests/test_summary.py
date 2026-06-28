from .conftest import client


def test_summary():

    response = client.get("/summary/")

    assert response.status_code == 200