package org.example.share.service;

import org.example.share.entity.Share;
import org.example.share.exception.NoSuchShareExistException;
import org.example.share.exception.ShareAlreadyExistException;
import org.example.share.repo.ShareRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;


@Service()
public class ShareServiceImpl implements ShareService {


    @Autowired
    private ShareRepo shareDao;

    public void setShareDao(ShareRepo shareDao) {
        this.shareDao = shareDao;
    }

    @Override
    public List<Share> getAllShares() {
        return shareDao.findAll();
    }

    @Override
    public boolean insertShare(Share share) {
        if(shareDao.existsById(share.getShareId())){
            throw new ShareAlreadyExistException("Share with ID "+share.getShareId()+" already exist");
        }
        else
            shareDao.save(share);
        return true;
    }

    @Override
    public boolean deleteShare(int id) {
        if(!shareDao.existsById(id)){
            throw new NoSuchShareExistException("No Share Exist with ID "+id);
        }
        else
            shareDao.deleteById(id);
        return true;
    }

    @Override
    public boolean updateMarketPrice(int id, int marketPrice) {
        Optional<Share> opShare= shareDao.findById(id);

        if(opShare.isPresent()){
            Share share=opShare.get();
            share.setMarket_price(marketPrice);
            shareDao.save(share);
            return true;
        }

        throw new NoSuchShareExistException("No Share Exist with ID "+id);

    }

    @Override
    public Share getShareById(int id) {
        Optional<Share> opShare= shareDao.findById(id);
        Share share=null;
        if(opShare.isPresent()) {
            share = opShare.get();return share;
        }
        throw new NoSuchShareExistException("No Share Exist with ID "+id);
    }

}